import { Link } from "@tanstack/react-router";
import { useStudy } from "@/lib/store";
import { FormulaSheet } from "./formula-sheet";
import { LambdaMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const navLink =
  "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground";

export function SiteHeader() {
  const { errors } = useStudy();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <Link to="/" className="mr-2 flex shrink-0 items-center gap-2">
          <LambdaMark />
          <span className="hidden font-display text-lg font-semibold sm:inline">Lambda</span>
        </Link>
        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto whitespace-nowrap">
          <Link to="/" activeOptions={{ exact: true }} className={navLink}>
            Topics
          </Link>
          <Link to="/weak-spots" className={navLink}>
            Weak spots
            {errors.length > 0 && (
              <span className="ml-1.5 rounded-full bg-marker px-1.5 py-0.5 font-mono text-xs text-marker-foreground">
                {errors.length}
              </span>
            )}
          </Link>
          <Link to="/stats" className={navLink}>
            Statistics
          </Link>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <FormulaSheet />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
