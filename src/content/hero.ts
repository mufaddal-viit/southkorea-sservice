import type { HeroContent } from "@/types/hero";

/**
 * Single source of truth for the landing hero.
 *
 * Everything the Hero renders is driven from here so copy, CTAs, stats and the
 * decorative layer can change without touching the component. Text values fall
 * back to env vars first (per-deployment overrides), then to the defaults below.
 */
export const heroContent: HeroContent = {
  eyebrow: {
    label: process.env.NEXT_PUBLIC_HERO_EYEBROW || "K-ETA · Visa · Appointments",
    icon: "taegeuk",
  },

  headline: {
    lead: process.env.NEXT_PUBLIC_HERO_HEADLINE_LEAD || "Your South Korea visa",
    highlight:
      process.env.NEXT_PUBLIC_HERO_HEADLINE_HIGHLIGHT || "appointment, secured",
  },

  subheadline:
    process.env.NEXT_PUBLIC_HERO_SUBHEADLINE ||
    "We track consulate slots around the clock and book the earliest date available for your embassy — so you can plan the trip, not the paperwork.",

  actions: [
    {
      id: "book",
      label: "Book an appointment",
      href: "/book",
      variant: "primary",
    },
    {
      id: "check",
      label: "Check availability",
      href: "/availability",
      variant: "secondary",
    },
  ],

  stats: [
    { id: "booked", value: "12,400+", label: "Appointments booked" },
    { id: "embassies", value: "38", label: "Embassies covered" },
    { id: "wait", value: "9 days", label: "Median wait secured" },
  ],

  trustNote: {
    text: "No slot found, no fee — every booking is backed by our full refund promise.",
    icon: "shield",
  },

  /**
   * Decorative backdrop. Each item is positioned with percentage insets so the
   * layout holds at any viewport. `delay`/`duration` stagger the float loop and
   * `depth` maps to opacity + blur, giving a cheap parallax feel.
   */
  decorations: [
    { id: "gate", icon: "gate", top: "8%", left: "4%", size: 132, depth: "far", delay: 0, duration: 13 },
    { id: "taegeuk", icon: "taegeuk", top: "18%", right: "8%", size: 96, depth: "near", delay: 1.4, duration: 9 },
    { id: "mountains", icon: "mountains", bottom: "6%", left: "10%", size: 168, depth: "far", delay: 0.8, duration: 15 },
    { id: "stamp", icon: "stamp", top: "58%", right: "5%", size: 108, depth: "mid", delay: 2.1, duration: 11 },
    { id: "hanok", icon: "hanok", bottom: "14%", right: "22%", size: 120, depth: "far", delay: 3.2, duration: 14 },
    { id: "lattice", icon: "lattice", top: "6%", left: "46%", size: 88, depth: "mid", delay: 2.6, duration: 12 },
    { id: "passport", icon: "passport", bottom: "22%", left: "32%", size: 76, depth: "near", delay: 1.9, duration: 10 },
  ],
};
