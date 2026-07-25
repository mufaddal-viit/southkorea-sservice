import Link from "next/link";
import type { HeroAction, HeroContent } from "@/types/hero";
import { heroContent as defaultContent } from "@/content/hero";
import HeroBackdrop from "./HeroBackdrop";
import { HeroIcon } from "./icons";

const actionStyles: Record<HeroAction["variant"], string> = {
  primary:
    "bg-teal-700 text-white shadow-lg shadow-teal-900/20 hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-900/25 focus-visible:outline-teal-700",
  secondary:
    "border border-teal-700/30 bg-white/70 text-teal-900 backdrop-blur-sm hover:border-teal-700/60 hover:bg-white hover:-translate-y-0.5 focus-visible:outline-teal-700 dark:bg-slate-900/60 dark:text-teal-100 dark:hover:bg-slate-900",
};

export interface HeroProps {
  /** Overrides any subset of the default content in `src/content/hero.ts`. */
  content?: Partial<HeroContent>;
  className?: string;
}

/**
 * Landing hero for the visa appointment service.
 *
 * Server component — all copy, CTAs, stats and backdrop motifs come from
 * config, so this file rarely needs to change. Pass `content` to override any
 * slice of it (e.g. a localised or campaign-specific variant).
 */
export default function Hero({ content, className = "" }: HeroProps) {
  const {
    eyebrow,
    headline,
    subheadline,
    actions,
    stats,
    trustNote,
    decorations,
  } = { ...defaultContent, ...content };

  return (
    <section
      aria-labelledby="hero-heading"
      className={`relative isolate overflow-hidden bg-gradient-to-b from-teal-50 via-sky-50/60 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 ${className}`}
    >
      {/* Soft celadon wash behind the content */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-teal-200/30 blur-3xl dark:bg-teal-500/10"
      />

      <HeroBackdrop decorations={decorations} />

      <div className="relative mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-teal-800 backdrop-blur-sm dark:border-teal-300/20 dark:bg-slate-900/60 dark:text-teal-200">
          <HeroIcon name={eyebrow.icon} className="h-4 w-4 shrink-0" />
          {eyebrow.label}
        </span>

        <h1
          id="hero-heading"
          className="mt-8 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
        >
          {headline.lead}{" "}
          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-sky-700 bg-clip-text text-transparent dark:from-teal-300 dark:via-emerald-300 dark:to-sky-300">
            {headline.highlight}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
          {subheadline}
        </p>

        {actions.length > 0 && (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {actions.map((action) => {
              const classes = `inline-flex items-center justify-center rounded-xl px-8 py-3.5 text-base font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${actionStyles[action.variant]}`;

              return action.external ? (
                <a
                  key={action.id}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes}
                >
                  {action.label}
                </a>
              ) : (
                <Link key={action.id} href={action.href} className={classes}>
                  {action.label}
                </Link>
              );
            })}
          </div>
        )}

        {trustNote && (
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <HeroIcon
              name={trustNote.icon}
              className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300"
            />
            {trustNote.text}
          </p>
        )}

        {stats.length > 0 && (
          <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-teal-900/10 bg-teal-900/10 sm:grid-cols-3 dark:border-white/10 dark:bg-white/10">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col-reverse bg-white/80 px-6 py-8 backdrop-blur-sm transition-colors hover:bg-white dark:bg-slate-900/70 dark:hover:bg-slate-900"
              >
                <dt className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-bold text-teal-800 dark:text-teal-300">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
