import Link from "next/link";
import { getEntries } from "@/lib/content";

export default function Projects() {
  const projects = getEntries("projects");

  return (
    <div className="max-w-2xl">
      <p
        className="text-accent"
        style={{
          fontFamily: "var(--font-ibm-plex-mono), monospace",
          fontSize: "10.5px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        Side Projects
      </p>
      <h1
        className="mt-2 mb-10 text-ink"
        style={{
          fontFamily: "var(--font-fraunces), Georgia, serif",
          fontSize: "1.875rem",
          fontWeight: 600,
          letterSpacing: "-0.025em",
          lineHeight: 1.15,
        }}
      >
        Projects
      </h1>

      {projects.length === 0 ? (
        <p className="text-ink-dim" style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "13px" }}>
          No projects yet.
        </p>
      ) : (
        <ul className="divide-y divide-site-border">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex items-baseline justify-between py-4 transition-colors duration-150"
              >
                <span className="text-ink-muted group-hover:text-ink transition-colors duration-150 text-[14px] leading-snug pr-4">
                  {p.title}
                </span>
                <span
                  className="text-ink-dim shrink-0 group-hover:text-accent transition-colors duration-150"
                  style={{
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    fontSize: "11px",
                    letterSpacing: "0.04em",
                  }}
                >
                  {p.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
