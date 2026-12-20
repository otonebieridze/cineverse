type ChevronIconProps = {
  direction: "left" | "right" | "down";
  className?: string;
};

const ROTATION_CLASS_NAMES = {
  left: "rotate-180",
  right: "",
  down: "rotate-90",
} as const;

export function ChevronIcon({ direction, className = "" }: ChevronIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${ROTATION_CLASS_NAMES[direction]} ${className}`}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
