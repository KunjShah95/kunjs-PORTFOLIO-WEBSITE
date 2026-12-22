import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * shadcn's `cn`. The type scale uses names like `text-body-md`, which
 * tailwind-merge would otherwise read as a colour and drop whenever a real
 * colour class follows it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["body-lg", "body-md", "body-sm", "headline-xl", "headline-xl-mobile", "headline-lg", "headline-md", "label-meta", "label-section", "label-badge"] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
