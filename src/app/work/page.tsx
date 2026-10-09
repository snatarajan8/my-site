import Link from "next/link";
import { getCompanies } from "@/lib/work";

export default function Work() {
  const companies = getCompanies();

  return (
    <article className="max-w-3xl pb-8">
      <p className="uppercase">Software Engineering</p>
      <h1 className="mt-2">Work</h1>
      <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-ink">
        Where I&apos;ve worked and what I built there.
      </p>

      <ul className="mt-10 space-y-4">
        {companies.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/work/${c.slug}`}
              className="group block rounded border border-site-border bg-bg-elevated p-5 transition-colors hover:border-accent hover:bg-bg-hover"
            >
              <span className="font-mono text-[10.5px] text-ink-muted">
                {c.role ? `${c.role} · ` : ""}
                {c.date}
              </span>
              <span
                className="mt-2 block text-ink"
                style={{
                  fontFamily: "var(--font-fraunces), Georgia, serif",
                  fontSize: "1.25rem",
                  fontWeight: 500,
                  lineHeight: 1.25,
                }}
              >
                {c.title}
              </span>
              <span className="mt-2 block text-[14px] leading-relaxed text-ink-body">
                {c.summary}
              </span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-site-border px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
