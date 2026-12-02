import type { SVGProps } from "react";

export type ChevronDirection  = "left" | "right" | "up" | "down";

type ChevronProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  direction?: ChevronDirection ;
};

// Un tracé par direction : pointe du chevron vers le côté demandé
const paths: Record<ChevronDirection, string> = {
  left: "M15 18l-6-6 6-6",
  right: "M9 18l6-6-6-6",
  up: "M18 15l-6-6-6 6",
  down: "M6 9l6 6 6-6",
};

export default function Chevron({ direction = "right", ...props }: ChevronProps) {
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
