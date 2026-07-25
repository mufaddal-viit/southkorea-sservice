/** Icon keys registered in `src/components/hero/icons.tsx`. */
export type HeroIconName =
  | "taegeuk"
  | "gate"
  | "hanok"
  | "mountains"
  | "stamp"
  | "passport"
  | "lattice"
  | "shield";

export type HeroActionVariant = "primary" | "secondary";

export interface HeroAction {
  id: string;
  label: string;
  href: string;
  variant: HeroActionVariant;
  /** Renders as a plain anchor with rel="noopener" instead of next/link. */
  external?: boolean;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
}

/** Distance band for a backdrop icon — drives opacity, blur and drift amplitude. */
export type HeroDecorationDepth = "near" | "mid" | "far";

export interface HeroDecoration {
  id: string;
  icon: HeroIconName;
  /** Percentage insets. Provide one of top/bottom and one of left/right. */
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  /** Rendered edge length in px. */
  size: number;
  depth: HeroDecorationDepth;
  /** Animation offset in seconds, to keep the float loops out of sync. */
  delay: number;
  /** Float loop length in seconds. */
  duration: number;
}

export interface HeroContent {
  eyebrow: { label: string; icon: HeroIconName };
  headline: { lead: string; highlight: string };
  subheadline: string;
  actions: HeroAction[];
  stats: HeroStat[];
  trustNote?: { text: string; icon: HeroIconName };
  decorations: HeroDecoration[];
}
