import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** The mark: the Kaliyugaa calendar-stone glyph (public/brand/logo.png). */
export function Mark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/logo.png"
      alt=""
      aria-hidden="true"
      className={cn("size-7 shrink-0 object-contain", className)}
    />
  );
}

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      className={cn(
        "inline-flex items-center gap-2.5 text-foreground transition-opacity duration-150 hover:opacity-80",
        className,
      )}
      aria-label="Kaliyugaa home"
    >
      <Mark />
      <span className="font-sans text-sm font-semibold tracking-tight">
        Kaliyugaa
      </span>
      {compact ? null : (
        <span className="hidden items-center gap-2 sm:flex">
          <span aria-hidden="true" className="h-3.5 w-px bg-border" />
          <span className="font-mono text-xs font-medium uppercase tracking-[var(--tracking-label)] text-muted-foreground">
            AGS3
          </span>
        </span>
      )}
    </Link>
  );
}
