import type { Palette } from "@/components/atmosphere/renderer";

/**
 * The same hills in different light. Text sits directly on `scenes`, so the
 * brightest (dark theme) or darkest (light theme) part of the sky behind it
 * has to keep 4.5:1; check before lightening `sun` or `horizon`.
 */
const morning: Palette = { sky: "#d3e2e8", horizon: "#f7e6d2", far: "#a9c0c8", near: "#12343d", sun: "#fff3dc" };
const evening: Palette = { sky: "#0c1a20", horizon: "#2a4148", far: "#223a42", near: "#050b0d", sun: "#685545" };

export const scenes = {
  hero: { light: morning, dark: evening },
  close: {
    light: { sky: "#17323b", horizon: "#e0a27c", far: "#5d7880", near: "#081a20", sun: "#ffd9b0" },
    dark: { sky: "#0a171c", horizon: "#8a5d48", far: "#2f474e", near: "#04090b", sun: "#e6b48c" },
  },
} satisfies Record<string, { light: Palette; dark: Palette }>;

type Look = { light: Palette; dark: Palette; seed: number };

const looks: Record<string, Look> = {
  walkcast: {
    light: { sky: "#ead9d0", horizon: "#f6cdb4", far: "#cfa798", near: "#4b231c", sun: "#ffeedd" },
    dark: { sky: "#1c1210", horizon: "#6b4032", far: "#4a2d25", near: "#0b0605", sun: "#e0a98c" },
    seed: 3,
  },
  onramp: {
    light: { sky: "#c6d7e6", horizon: "#edf1f2", far: "#9db4c9", near: "#14304d", sun: "#ffffff" },
    dark: { sky: "#0c1520", horizon: "#34506c", far: "#263d55", near: "#050a10", sun: "#9fc0dd" },
    seed: 5,
  },
  engineeros: {
    light: { sky: "#cfdfd4", horizon: "#f1edd3", far: "#a3bda9", near: "#17382a", sun: "#fffbe6" },
    dark: { sky: "#0d1712", horizon: "#3d5a49", far: "#294236", near: "#050a07", sun: "#c7cf9d" },
    seed: 8,
  },
  estate360: {
    light: { sky: "#efe3cb", horizon: "#f5cf97", far: "#d3b483", near: "#4f3412", sun: "#fff4dc" },
    dark: { sky: "#1a140b", horizon: "#6d5228", far: "#4b391d", near: "#0a0703", sun: "#e3bd7c" },
    seed: 11,
  },
  "archmind-ai": {
    light: { sky: "#c3dcdc", horizon: "#f3e9d8", far: "#92b8b8", near: "#0b3c3f", sun: "#fff6e4" },
    dark: { sky: "#091617", horizon: "#2f5759", far: "#214244", near: "#030909", sun: "#a9cfc6" },
    seed: 14,
  },
};

/** Projects without their own light borrow one, spread by name so neighbours differ. */
export function lookFor(slug: string): Look {
  if (looks[slug]) return looks[slug];
  const n = [...slug].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const base = Object.values(looks)[n % Object.keys(looks).length];
  return { ...base, seed: 20 + (n % 40) };
}
