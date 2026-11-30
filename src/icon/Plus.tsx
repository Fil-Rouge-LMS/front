import type { SVGProps } from "react";

type PlusProps = Omit<SVGProps<SVGSVGElement>, "children">;

// Icône "plus" : un trait vertical et un trait horizontal qui se croisent au centre
export default function Plus(props: PlusProps) {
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
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
