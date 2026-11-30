import type { SVGProps } from "react";

export type ChevronDirection = "gauche" | "droit" | "haut" | "bas";

type ChevronProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  direction?: ChevronDirection;
};

// Un tracé par direction : pointe du chevron vers le côté demandé
const paths: Record<ChevronDirection, string> = {
  gauche: "M15 18l-6-6 6-6",
  droit: "M9 18l6-6-6-6",
  haut: "M18 15l-6-6-6 6",
  bas: "M6 9l6 6 6-6",
};

export default function Chevron({ direction = "droit", ...props }: ChevronProps) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={paths[direction]} />
    </svg>
  );
}
