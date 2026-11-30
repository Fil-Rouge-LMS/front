import type { SVGProps } from "react";

type CheckProps = Omit<SVGProps<SVGSVGElement>, "children">;

// Icône de validation : coche simple (petit trait à gauche, grand trait à droite)
export default function Check(props: CheckProps) {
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
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
