import { cn } from "@/lib/utils";

/** Lambda's mark: the wavelength symbol riding a wave. Colours are fixed so it matches the tab icon. */
export function LambdaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id="lambda-mark-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2408d8" />
          <stop offset="0.55" stopColor="#6a0cd8" />
          <stop offset="1" stopColor="#e620b8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#lambda-mark-fill)" />
      <path
        d="M8 40c6 0 6-14 12-14s6 14 12 14 6-14 12-14 6 14 12 14"
        fill="none"
        stroke="#1ae3e8"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M22 14h6l14 36h-7L31 39 23 50h-7l12-18-4-12h-2z" fill="#ffffff" />
    </svg>
  );
}
