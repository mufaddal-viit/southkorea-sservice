import type { ReactElement, SVGProps } from "react";
import type { HeroIconName } from "@/types/hero";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Taegeuk — the red/blue swirl at the centre of the national flag. */
const Taegeuk = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="32" cy="32" r="24" />
    <path d="M32 8a12 12 0 0 0 0 24 12 12 0 0 1 0 24" />
    <path d="M12 20 4 15M12 44 4 49M52 20l8-5M52 44l8 5" strokeWidth={1.5} />
  </svg>
);

/** Gwanghwamun-style gate: tiered roof over a walled arch. */
const Gate = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6 20 32 8l26 12" />
    <path d="M10 20h44l-4 6H14z" />
    <path d="M12 26 32 17l20 9" strokeWidth={1.5} />
    <path d="M14 32h36v24H14z" />
    <path d="M26 56V44a6 6 0 0 1 12 0v12" />
    <path d="M14 38h36" strokeWidth={1.5} />
  </svg>
);

/** Hanok eave — the upward-curling tiled roofline of a traditional house. */
const Hanok = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 34c8-14 18-20 28-20s20 6 28 20" />
    <path d="M4 34c4 4 8 5 12 4M60 34c-4 4-8 5-12 4" />
    <path d="M14 40v16h36V40" />
    <path d="M24 56V46h16v10" strokeWidth={1.5} />
    <path d="M32 14V6" strokeWidth={1.5} />
  </svg>
);

/** Layered mountain ridges — Seoraksan silhouette. */
const Mountains = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2 48 20 22l12 16 8-10 22 20z" />
    <path d="M14 34c3 2 6 2 9 0M36 32c3 2 6 2 9 0" strokeWidth={1.5} />
    <circle cx="47" cy="14" r="6" strokeWidth={1.5} />
  </svg>
);

/** Entry stamp — circular immigration mark. */
const Stamp = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="32" cy="32" r="22" strokeDasharray="4 3" />
    <circle cx="32" cy="32" r="15" />
    <path d="M23 30h18M23 36h12" strokeWidth={1.5} />
    <path d="M32 17v6M32 41v6" strokeWidth={1.5} />
  </svg>
);

/** Passport booklet with a boarding mark. */
const Passport = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M14 8h30a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H14z" />
    <path d="M14 8a4 4 0 0 0-4 4v40a4 4 0 0 0 4 4" />
    <circle cx="31" cy="26" r="8" strokeWidth={1.5} />
    <path d="M23 26h16M31 18v16" strokeWidth={1.2} />
    <path d="M24 44h14" strokeWidth={1.5} />
  </svg>
);

/** Dancheong lattice — the geometric window grid of a hanok. */
const Lattice = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="8" y="8" width="48" height="48" rx="3" />
    <path d="M24 8v48M40 8v48M8 24h48M8 40h48" strokeWidth={1.5} />
    <path d="M24 24h16v16H24z" strokeWidth={1.5} />
  </svg>
);

const Shield = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M32 6 12 14v16c0 12 8 22 20 28 12-6 20-16 20-28V14z" />
    <path d="m23 31 6 6 13-13" />
  </svg>
);

export const heroIcons: Record<
  HeroIconName,
  (props: IconProps) => ReactElement
> = {
  taegeuk: Taegeuk,
  gate: Gate,
  hanok: Hanok,
  mountains: Mountains,
  stamp: Stamp,
  passport: Passport,
  lattice: Lattice,
  shield: Shield,
};

export function HeroIcon({
  name,
  ...props
}: IconProps & { name: HeroIconName }) {
  const Icon = heroIcons[name];
  if (!Icon) return null;
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}
