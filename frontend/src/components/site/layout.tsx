import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase",
        onDark ? "text-accent" : "text-primary",
      )}
    >
      <span aria-hidden="true" className={cn("h-px w-8", onDark ? "bg-accent" : "bg-primary")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  id,
  onDark = false,
  children,
}: {
  eyebrow: string;
  heading: string;
  id: string;
  onDark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={cn(
          "mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]",
          onDark ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {heading}
      </h2>
      {children}
    </div>
  );
}

export function StatusBadge({ planned, children }: { planned: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        planned
          ? "border border-dashed border-primary/50 text-primary"
          : "bg-accent text-accent-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", planned ? "border border-primary" : "bg-primary")}
      />
      {children}
    </span>
  );
}
