import type { ComponentProps } from "react";
import { ChevronIcon } from "@/components/ChevronIcon";

// A native select with its own chevron, so the arrow sits at the same inset in every browser.
// className styles the wrapper (e.g. spacing); every other prop goes to the <select>.
export function Select({ className = "", ...props }: ComponentProps<"select">) {
  return (
    <span className={`relative block ${className}`}>
      <select
        {...props}
        className="h-11 w-full appearance-none rounded-full border border-border bg-background pr-11 pl-4 text-sm"
      />
      <ChevronIcon
        direction="down"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
      />
    </span>
  );
}
