export function HairlineArrow({ width = 30 }: { width?: number }) {
  return (
    <svg
      className="fine-arrow"
      width={width}
      height={16}
      viewBox="0 0 30 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1 8h27M22 2l6 6-6 6"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
