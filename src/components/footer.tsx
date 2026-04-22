import { site } from "@/data/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border/60 bg-surface/40"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-accent"
          >
            {site.email}
          </a>
          <a
            href={site.socials.github.url}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={site.socials.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
