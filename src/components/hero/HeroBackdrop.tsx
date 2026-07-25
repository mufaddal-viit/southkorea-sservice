import type { CSSProperties } from "react";
import type { HeroDecoration, HeroDecorationDepth } from "@/types/hero";
import { HeroIcon } from "./icons";

/** Opacity / blur / drift amplitude per depth band. */
const depthStyles: Record<
  HeroDecorationDepth,
  { className: string; drift: string }
> = {
  near: {
    className: "text-teal-600/25 dark:text-teal-300/25",
    drift: "14px",
  },
  mid: {
    className: "text-emerald-700/15 dark:text-emerald-300/15 blur-[0.5px]",
    drift: "10px",
  },
  far: {
    className: "text-slate-500/10 dark:text-slate-300/10 blur-[1.5px]",
    drift: "7px",
  },
};

/**
 * Decorative-only layer of floating Korean motifs.
 *
 * Pure CSS animation (no client JS) and `aria-hidden`, so it costs nothing at
 * runtime and is invisible to assistive tech. Motion is disabled automatically
 * under `prefers-reduced-motion` — see `.hero-float` in globals.css.
 */
export default function HeroBackdrop({
  decorations,
}: {
  decorations: HeroDecoration[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {decorations.map((item) => {
        const depth = depthStyles[item.depth];

        return (
          <span
            key={item.id}
            className={`hero-float absolute ${depth.className}`}
            style={
              {
                top: item.top,
                bottom: item.bottom,
                left: item.left,
                right: item.right,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`,
                "--hero-drift": depth.drift,
              } as CSSProperties
            }
          >
            <HeroIcon
              name={item.icon}
              width={item.size}
              height={item.size}
              className="max-w-[18vw]"
            />
          </span>
        );
      })}
    </div>
  );
}
