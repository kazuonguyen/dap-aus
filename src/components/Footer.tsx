import Link from "next/link";
import { GitFork, BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">AUS Early Warning</span>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-xs text-muted-foreground">ACML 2026</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/PhongLam26/aus-early-warning-acml2026"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <GitFork className="h-4 w-4" />
              GitHub
            </Link>
            <Link
              href="https://aclanthology.org/events/acml-2026/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <BookOpen className="h-4 w-4" />
              ACML 2026
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Stage-Aware Early Warning of Australian Winter Crop Yield Shortfall Using Daily Weather and Soil Data.
          <br />
          Research project submitted to the 16th Annual Conference on Algorithmic Machine Learning.
        </p>
      </div>
    </footer>
  );
}
