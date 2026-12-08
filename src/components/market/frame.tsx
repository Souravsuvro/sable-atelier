import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/studio/boot";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-ink text-cream">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-ink px-4 py-3">
        <Link to="/" aria-label="Sable Atelier home">
          <Wordmark />
        </Link>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link to="/investors" className="inline-flex min-h-11 items-center px-3 text-muted">
            Investors
          </Link>
          <Link to="/login" className="inline-flex min-h-11 items-center rounded-full bg-brass px-4 font-medium text-ink">
            Start the trial
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
