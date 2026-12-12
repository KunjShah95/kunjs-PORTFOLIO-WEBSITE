"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentProps, ForwardRefExoticComponent, RefAttributes } from "react";
import { AnimatePresence, motion, useReducedMotion } from "@/lib/motion-client";
import { track } from "@vercel/analytics";
import { Icon } from "@/components/icon";
import { TurnstileField } from "@/components/contact/turnstile";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import { projectFocusOptions, services, site, timelineOptions } from "@/lib/site-data";
import { initialContactState } from "@/app/contact/contact-state";
import { submitInquiry } from "@/app/contact/actions";
import { hasPhone, intakeMessage, whatsappHrefFor } from "@/lib/contact-links";

type Field = "name" | "email" | "details";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Client-side mirror of the server rules, for instant feedback. */
function validate(form: HTMLFormElement): Errors {
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const details = String(data.get("details") ?? "").trim();
  const errors: Errors = {};
  if (!name) errors.name = "Add your name so I know who to reply to.";
  if (!email) errors.email = "Add an email address for the reply.";
  else if (!EMAIL.test(email)) errors.email = "That email address looks incomplete.";
  if (details.length < 20) errors.details = "A sentence or two about the project helps (20+ characters).";
  return errors;
}

/**
 * WebMCP declarative form annotations. Browsers with an in-page agent read
 * these to expose the form as a callable tool; everyone else ignores them.
 *
 * `toolname` and `tooldescription` are not in React's DOM types yet, so the
 * form element is widened to accept them. They are passed one by one rather
 * than spread from a constant: a spread makes the JSX transform treat the
 * element's children as a dynamic list, and React then demands a key on
 * every one of them — which puts a warning in every visitor's console.
 */
const webMcpForm = {
  toolname: "send_project_inquiry",
  tooldescription:
    "Send a project inquiry to Kunj Shah by email. Requires a name, a work email and at least 20 characters of project details. Kunj replies within one working day.",
} as const;

/**
 * The form element, widened to accept the WebMCP annotations.
 *
 * `toolname` and `tooldescription` are not in React's DOM types yet, so
 * the props are intersected rather than cast — a cast would hide the real
 * shape of the element from anyone reading it.
 */
type WebMcpFormProps = {
  toolname: string;
  tooldescription: string;
};

const MotionForm = motion.form as ForwardRefExoticComponent<
  Omit<ComponentProps<typeof motion.form>, "ref"> &
    WebMcpFormProps &
    RefAttributes<HTMLFormElement>
>;

/** Chip-styled radio: a real input that agents and assistive tech can operate. */const chipBase =
  "relative h-11 px-3 rounded-xl font-body-sm text-body-sm flex items-center gap-1 border cursor-pointer transition-all duration-200 active:scale-[0.98] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-text-primary/15";
const chipOn = "bg-primary-container text-on-primary border-primary-container";
const chipOff =
  "bg-surface-subtle text-text-secondary border-transparent hover:border-border-hairline hover:text-text-primary";

const inputBase =
  "w-full px-3.5 py-3 rounded-xl bg-surface-subtle text-text-primary font-body-md text-body-md placeholder:text-text-muted border border-transparent focus:outline-hidden focus:bg-surface-card focus:border-text-primary/25 focus:ring-4 focus:ring-text-primary/5 transition-[background-color,border-color,box-shadow] duration-200 aria-invalid:border-error/60 aria-invalid:bg-surface-card aria-invalid:focus:ring-error/10";

/**
 * Service catalogue plus the project inquiry form, in one client boundary so
 * a service card can prefill the details textarea through a shared ref.
 *
 * Submission goes through the `submitInquiry` Server Action, which validates,
 * runs the spam guards, and emails the message via Resend. The local `validate`
 * pass below is only a fast pre-check — the server re-validates regardless.
 */
export function ContactBody({ showServices = true }: { showServices?: boolean } = {}) {
  const reduce = useReducedMotion();
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [focus, setFocus] = useState<string>(projectFocusOptions[0]);
  const [timeline, setTimeline] = useState<string>(timelineOptions[1]);
  const [state, formAction, pending] = useActionState(submitInquiry, initialContactState);
  /** Errors from the local pre-check, which runs before the action is sent. */
  const [localErrors, setLocalErrors] = useState<Errors>({});
  /** Fields edited since the last submit, so a stale server error clears. */
  const [edited, setEdited] = useState<Partial<Record<Field, boolean>>>({});
  const [flash, setFlash] = useState(false);
  /** Timestamp the form was hydrated, for the minimum-fill-time guard. */
  const [renderedAt] = useState(() => Date.now());
  /**
   * Turnstile token, when the widget is configured. Submitted as a hidden
   * field so the server action can verify it; empty and ignored when
   * Turnstile is not set up.
   */
  const [turnstileToken, setTurnstileToken] = useState("");
  /**
   * Reaching the contact page is not the same as starting an inquiry, and
   * the gap between the two is where the funnel leaks. One event, the first
   * time the visitor touches a field.
   */
  const started = useRef(false);

  /**
   * Server errors, minus any field the visitor has since touched, with the
   * local pre-check winning where both exist. Derived rather than copied into
   * state by an effect, so a rejected submit costs one render, not two.
   */
  const errors: Errors = useMemo(() => {
    const merged: Errors = { ...state.errors };
    for (const [field, message] of Object.entries(localErrors)) {
      const key = field as Field;
      merged[key] = edited[key] ? undefined : message;
    }
    for (const key of Object.keys(merged) as Field[]) {
      if (edited[key]) delete merged[key];
    }
    return merged;
  }, [state.errors, localErrors, edited]);

  /**
   * Runs once per server response: records the outcome once, then moves focus
   * to the first field the server rejected.
   *
   * Keyed on the state *object* rather than `status`, because the action
   * returns a fresh object each submit — so two consecutive successes each
   * register, where a `status` comparison would collapse them into one.
   */
  const handledState = useRef<typeof state | null>(null);
  useEffect(() => {
    if (state === handledState.current) return;
    handledState.current = state;
    if (state.status === "idle") {
      const first = (Object.keys(errors) as Field[])[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // One event, not two: `status` separates a delivered inquiry from a
    // rejected one in the dashboard, and the selected chips ride along so
    // lead quality is readable without a second join.
    track("Contact Form Submitted", { status: state.status, focus, timeline });
  }, [state, errors, focus, timeline]);

  /**
   * `useActionState` has no reset, so dismissing the success panel means
   * recording that we already showed this particular response. Keying on the
   * state object rather than a boolean means a second successful send still
   * shows the panel, because the action returns a new object each time.
   */
  const [dismissed, setDismissed] = useState<typeof state | null>(null);
  const sent = state.status === "success" && dismissed !== state;
  const errored = state.status === "error" && state.message !== "";

  function prefill(serviceTitle: string) {
    const el = detailsRef.current;
    if (!el) return;
    el.value = `Hi Kunj, I'm reaching out about "${serviceTitle}".\n\nOur current setup:\nKey goals and timeline: `;
    el.focus();
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    // Brief highlight so the eye follows the jump to the form.
    setFlash(true);
    window.setTimeout(() => setFlash(false), 900);
  }

  /** Re-check a single field on blur, but only once it has an error shown. */
  function revalidate(field: Field) {
    if (!errors[field] || !formRef.current) return;
    setEdited((e) => ({ ...e, [field]: true }));
    setLocalErrors((e) => ({ ...e, [field]: validate(formRef.current!)[field] }));
  }

  /** Clear a field's error as soon as the visitor starts fixing it. */
  function clearError(field: Field) {
    if (!errors[field]) return;
    setEdited((e) => ({ ...e, [field]: true }));
  }

  /**
   * The first time the visitor touches a field, the funnel has started.
   * Reported once per page view — every later keystroke would be noise.
   */
  function handleFormFocus() {
    if (started.current) return;
    started.current = true;
    track("Contact Form Started");
  }

  /**
   * Local gate before the action runs, so an obviously incomplete form never
   * costs a round trip. The action re-validates — this is UX, not security.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (pending) return;
    const found = validate(event.currentTarget);
    if (Object.keys(found).length > 0) {
      event.preventDefault();
      setLocalErrors(found);
      setEdited({});
      const first = (Object.keys(found) as Field[])[0];
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  /**
   * The same inquiry, sent over WhatsApp instead of email.
   *
   * The form is uncontrolled, so FormData is the source of truth: whatever is
   * typed is read at click time and nothing has to be mirrored into state.
   * This is the shortest path in the whole site — one tap opens WhatsApp with
   * the message already written, and the visitor only has to press send.
   */
  function openWhatsApp() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const href = whatsappHrefFor(
      intakeMessage({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        company: String(data.get("company") ?? ""),
        focus: String(data.get("focus") ?? ""),
        timeline: String(data.get("timeline") ?? ""),
        details: String(data.get("details") ?? ""),
      }),
    );
    if (!href) return;
    track("Inquiry Sent on WhatsApp", { focus, timeline });
    window.open(href, "_blank", "noopener,noreferrer");
  }

  function reset() {
    formRef.current?.reset();
    setLocalErrors({});
    setEdited({});
    setDismissed(state);
  }

  /**
   * The error message under one field, or null.
   *
   * The `key` is not decoration. This element is built inside a function
   * call, so React cannot statically tell it is the only child, and it
   * warns about a missing key wherever it lands among its siblings.
   */
  const errorText = (field: Field) =>
    errors[field] ? (
      <motion.p
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1.5 font-body-sm text-body-sm text-error"
        id={`${field}-error`}
        initial={reduce ? false : { opacity: 0, y: -4 }}
        key={field}
        transition={{ duration: 0.2, ease: EASE_OUT }}
      >
        {errors[field]}
      </motion.p>
    ) : null;

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-10 items-start">
      {/* ----------------------------------------------------------- services */}
      {/* On a phone the form comes first: the catalogue is reference material
          for someone who already wants to write, and the services below can
          still prefill the textarea. Desktop keeps them side by side.
          The freelance page hides it: there the services bento above the
          form already is the catalogue, and repeating it would bury the
          form under its own menu. */}
      {showServices && (
      <div className="flex flex-col gap-5 lg:col-span-6 order-last lg:order-first">
        <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-text-primary">What I can build for you</h2>
        <div className="flex flex-col gap-3">
          {services.map((service) => (
            <div
              className="bg-surface-card rounded-2xl p-5 md:p-6 border border-border-hairline flex flex-col justify-between gap-4"
              key={service.title}
            >
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-headline-md text-headline-md text-text-primary">
                    {service.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    {service.problem}
                  </p>
                  <p className="font-body-md text-body-md text-text-secondary">{service.deliverable}</p>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    <span className="text-text-primary font-medium">Proof:</span> {service.proof}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border-hairline">
                <span className="font-body-sm text-body-sm text-text-muted">{service.pill}</span>
                <button
                  aria-controls="projectDetails"
                  aria-label={`${service.cta}: start an inquiry about ${service.title}`}
                  className="group/cta inline-flex items-center gap-1 h-11 -mr-2 px-2 rounded-[3px] font-body-sm text-body-sm font-medium text-text-primary hover:bg-surface-container active:scale-[0.97] transition-all"
                  onClick={() => prefill(service.title)}
                  type="button"
                >
                  {service.cta}
                  <Icon className="transition-transform duration-300 group-hover/cta:translate-x-0.5" name="arrow_forward" size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* ---------------------------------------------------- project inquiry */}
      {/* The anchor target for every "get in touch" link on the site. The
          scroll offset comes from `scroll-padding-top` on <html>, so the
          form lands directly under the fixed header. */}
      <div
        className={cn(
          "flex flex-col gap-5 lg:sticky lg:top-28 order-first lg:order-last",
          showServices ? "lg:col-span-6" : "lg:col-span-8 lg:col-start-3",
        )}
        id="inquiryForm"
      >
        <h2 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-text-primary" id="inquiry-title">
          Tell me about the project
        </h2>

        <div className="bg-surface-card rounded-2xl p-5 sm:p-6 md:p-8 shadow-[0_24px_48px_-24px_var(--color-shadow)] border border-border-hairline">
          <AnimatePresence initial={false} mode="wait">
            {sent ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-start gap-4 py-6"
                exit={{ opacity: 0 }}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                key="sent"
                role="status"
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                <span className="w-12 h-12 rounded-full bg-accent-emerald/15 text-accent-emerald flex items-center justify-center">
                  <svg aria-hidden="true" fill="none" height="22" viewBox="0 0 24 24" width="22">
                    <path
                      d="M5 12.5 10 17 19 7.5"
                      stroke="currentColor"
                      strokeDasharray="24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.2"
                      style={{ animation: "check-draw 420ms 120ms var(--ease-out) both" }}
                    />
                  </svg>
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-headline-lg text-headline-lg text-text-primary">Message received.</p>
                  <p className="font-body-md text-body-md text-text-secondary max-w-[40ch]">
                    I&apos;ll reply within a day. If it&apos;s urgent, email{" "}
                    <a className="text-text-primary link-draw" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </p>
                </div>
                <button
                  className="h-10 px-4 rounded-[3px] border border-border-hairline font-body-sm text-body-sm font-medium text-text-primary hover:border-text-muted active:scale-[0.98] transition-all"
                  onClick={reset}
                  type="button"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <MotionForm
                /* Passed one by one rather than spread from a constant.
                   A spread makes the JSX transform treat the element's
                   children as a dynamic list, and React then demands a key
                   on every one of them. Naming them explicitly keeps the
                   children statically analysable, so the warning (and the
                   noise it puts in every browser console) goes away. */
                toolname={webMcpForm.toolname}
                tooldescription={webMcpForm.tooldescription}
                animate={{ opacity: 1 }}
                action={formAction}
                aria-describedby="inquiry-effect"
                aria-labelledby="inquiry-title"
                className="relative flex flex-col gap-5"
                exit={{ opacity: 0 }}
                initial={false}
                key="form"
                name="project-inquiry"
                noValidate
                onFocus={handleFormFocus}
                onSubmit={handleSubmit}
                ref={formRef}
                transition={{ duration: 0.2 }}
              >
                {/* -- spam guard: hidden from people, irresistible to bots -- */}
                <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
                  <label htmlFor="companyWebsite">Website</label>
                  <input
                    autoComplete="off"
                    id="companyWebsite"
                    name="company_website"
                    tabIndex={-1}
                    type="text"
                  />
                </div>
                {/* -- spam guard: a human cannot submit this fast -- */}
                <input name="rendered_at" type="hidden" value={renderedAt} />
                {/* -- spam guard: bot verification token (only sent when
                       Turnstile is configured) -- */}
                <input name="cf-turnstile-response" type="hidden" value={turnstileToken} />

                {errored ? (
                  <p
                    className="flex items-start gap-2 rounded-xl bg-error/10 px-3.5 py-3 font-body-sm text-body-sm text-error"
                    role="alert"
                  >
                    <Icon className="mt-0.5 shrink-0" name="error" size={15} />
                    {state.message}
                  </p>
                ) : null}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="font-body-sm text-body-sm font-medium text-text-primary" htmlFor="userName">
                      Your name
                    </label>
                    <input
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={Boolean(errors.name)}
                      aria-required="true"
                      autoComplete="name"
                      className={inputBase}
                      id="userName"
                      maxLength={120}
                      name="name"
                      required
                      onBlur={() => revalidate("name")}
                      onChange={() => clearError("name")}
                      placeholder="Priya Mehta"
                      type="text"
                    />
                    {errorText("name")}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-body-sm text-body-sm font-medium text-text-primary" htmlFor="userEmail">
                      Work email
                    </label>
                    <input
                      aria-describedby={errors.email ? "email-error" : undefined}
                      aria-invalid={Boolean(errors.email)}
                      aria-required="true"
                      autoComplete="email"
                      className={inputBase}
                      id="userEmail"
                      inputMode="email"
                      name="email"
                      required
                      onBlur={() => revalidate("email")}
                      onChange={() => clearError("email")}
                      placeholder="name@company.com"
                      type="email"
                    />
                    {errorText("email")}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-body-sm text-body-sm font-medium text-text-primary" htmlFor="userCompany">
                    Company <span className="font-normal text-text-muted">(optional)</span>
                  </label>
                  <input
                    autoComplete="organization"
                    className={inputBase}
                    id="userCompany"
                    maxLength={160}
                    name="company"
                    placeholder="Startup or lab name"
                    type="text"
                  />
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className="font-body-sm text-body-sm font-medium text-text-primary mb-2">
                    What do you need? <span className="font-normal text-text-muted">(a default is picked, change it if it is wrong)</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {projectFocusOptions.map((option) => {
                      const active = focus === option;
                      return (
                        <label
                          className={cn(chipBase, "justify-between text-left", active ? chipOn : chipOff)}
                          key={option}
                        >
                          <input
                            checked={active}
                            className="absolute inset-0 z-10 m-0 cursor-pointer appearance-none opacity-0"
                            name="focus"
                            onChange={() => setFocus(option)}
                            type="radio"
                            value={option}
                          />
                          <span className="truncate">{option}</span>
                          <span
                            className={cn(
                              "transition-[opacity,transform] duration-200",
                              active ? "opacity-100 scale-100" : "opacity-0 scale-50",
                            )}
                          >
                            <Icon name="check" size={14} />
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                  <legend className="font-body-sm text-body-sm font-medium text-text-primary mb-2">Timeline <span className="font-normal text-text-muted">(approximate is fine)</span></legend>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-2">
                    {timelineOptions.map((option) => {
                      const active = timeline === option;
                      return (
                        <label
                          className={cn(chipBase, "justify-center whitespace-nowrap", active ? chipOn : chipOff)}
                          key={option}
                        >
                          <input
                            checked={active}
                            className="absolute inset-0 z-10 m-0 cursor-pointer appearance-none opacity-0"
                            name="timeline"
                            onChange={() => setTimeline(option)}
                            type="radio"
                            value={option}
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-2">
                  <label className="font-body-sm text-body-sm font-medium text-text-primary" htmlFor="projectDetails">
                    Project details
                  </label>
                  <textarea
                    aria-describedby={errors.details ? "details-error" : "details-hint"}
                    aria-invalid={Boolean(errors.details)}
                    className={cn(
                      inputBase,
                      "resize-none min-h-32",
                      flash && "shadow-[0_0_0_6px_rgb(16_185_129_/_0.18)]",
                    )}
                    aria-required="true"
                    id="projectDetails"
                    maxLength={5000}
                    minLength={20}
                    name="details"
                    onBlur={() => revalidate("details")}
                    onChange={() => clearError("details")}
                    placeholder="Your stack, where it breaks today, and what good looks like."
                    ref={detailsRef}
                    required
                    rows={5}
                  />
                  {errorText("details") ?? (
                    <p className="font-body-sm text-body-sm text-text-muted" id="details-hint">
                      Rough notes are fine. I&apos;ll ask follow-up questions.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  {/* Bot check. Renders nothing when Turnstile is not
                      configured, so the form looks and behaves the same as
                      before in that case.

                      The reset key is the action's response object, which
                      is a fresh object on every server response. A Turnstile
                      token is single-use, so the widget has to hand out a new
                      one after each submit — and keying on the response
                      does exactly that, without a second piece of state to
                      keep in sync. */}
                  <TurnstileField
                    onToken={setTurnstileToken}
                    resetKey={state}
                  />
                  <button
                    aria-describedby="inquiry-effect"
                    aria-live="polite"
                    className="group w-full h-12 px-5 rounded-[3px] bg-primary text-on-primary font-body-md text-body-md font-medium flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.99] transition-all disabled:cursor-progress disabled:opacity-80"
                    disabled={pending}
                    type="submit"
                  >
                    {pending ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin"
                        />
                        Sending
                      </>
                    ) : (
                      <>
                        Send message
                        <Icon className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px" name="send" size={16} />
                      </>
                    )}
                  </button>
                  {/* The same message, one tap from WhatsApp. Rendered only
                      when a number is published, so the button can never
                      open an empty chat picker. */}
                  {hasPhone && (
                    <button
                      className="w-full h-11 px-5 rounded-[3px] border border-border-hairline bg-surface-subtle text-text-primary font-body-sm text-body-sm font-medium flex items-center justify-center gap-2 hover:border-text-muted hover:bg-surface-card active:scale-[0.99] transition-all"
                      onClick={openWhatsApp}
                      type="button"
                    >
                      <Icon name="chat_bubble" size={15} />
                      Send these details on WhatsApp
                    </button>
                  )}
                  <p className="text-center font-body-sm text-body-sm text-text-muted" id="inquiry-effect">
                    {hasPhone
                      ? "One email to Kunj, or the same details straight to WhatsApp. Nothing is published or charged; your details are only used to reply."
                      : "Sends one email to Kunj. Nothing is published or charged. Replies within a day; your details are only used to reply."}
                  </p>
                </div>
              </MotionForm>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
