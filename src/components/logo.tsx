import { cn } from "@/lib/utils";

/** Lambda's mark: the wavelength symbol riding a wave. */
export function LambdaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M8 40c6 0 6-14 12-14s6 14 12 14 6-14 12-14 6 14 12 14"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-marker opacity-60"
      />
      <path d="M22 14h6l14 36h-7L31 39 23 50h-7l12-18-4-12h-2z" className="fill-primary-foreground" />
    </svg>
  );
}
