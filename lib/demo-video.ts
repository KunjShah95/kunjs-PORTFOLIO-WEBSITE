/**
 * On phones a recording is cropped to 960 of its 1280 columns so the product
 * can be read. These pages centre their content; the rest keep the left edge.
 * `scripts/phone-demos.sh` cuts the phone files at the same positions.
 */
const centred = new Set(["estate360", "learnai", "offerguard-ai", "smartflow-ai"]);

/** Sizing for a recording and its poster: 6:5 on phones, the full 8:5 above. */
export const demoFocus = (video: string) =>
  centred.has(video.split("/").pop() ?? "") ? "object-top" : "object-top max-sm:object-left-top";

/** Must match the `sm` breakpoint used by the crop. */
export const PHONE_MEDIA = "(max-width: 639px)";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Whether to leave the poster up instead of downloading a recording. */
export function savesData() {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  return Boolean(connection?.saveData) || /2g|3g/.test(connection?.effectiveType ?? "");
}
