import Link from "next/link";
import { site } from "@/data/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { PartyToggle } from "@/components/party-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight"
        >
          <span className="text-accent">&lt;</span>
          {site.name.split(" ").map((n) => n[0]).join("")}
          <span className="text-accent">/&gt;</span>
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md border border-accent bg-accent px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover sm:inline-block"
          >
            Resume
          </a>
          <ThemeToggle />
          <PartyToggle />
        </div>
      </nav>
    </header>
  );
}
