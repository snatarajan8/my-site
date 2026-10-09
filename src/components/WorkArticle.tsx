import Link from "next/link";

export type WorkSection = { heading: string; body: string[] };

type Props = {
  title: string;
  period: string;
  scope: string;
  stack: string[];
  lede: string;
  outcomes?: string[];
  sections: WorkSection[];
  backHref?: string;
  backLabel?: string;
};

const labelClass =
  "font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted";

export default function WorkArticle({
  title,
  period,
  scope,
  stack,
  lede,
  outcomes,
  sections,
  backHref = "/work/credit-karma",
  backLabel = "Credit Karma",
}: Props) {
  return (
    <article className="max-w-2xl pb-8">
      <Link
        href={backHref}
        className="font-mono text-[11px] text-ink-muted transition-colors hover:text-accent"
      >
        ← {backLabel}
      </Link>

      <p className="mt-8 uppercase">Initiative</p>
      <h1 className="mt-2">{title}</h1>
      <p className="mt-5 text-[17px] leading-[1.7] text-ink">{lede}</p>

      <dl className="mt-8 grid gap-x-8 gap-y-5 border-y border-site-border py-5 sm:grid-cols-[auto_1fr]">
        <div>
          <dt className={labelClass}>Period</dt>
          <dd className="mt-1.5 text-[13px] text-ink-body">{period}</dd>
        </div>
        <div>
          <dt className={labelClass}>Scope</dt>
          <dd className="mt-1.5 text-[13px] text-ink-body">{scope}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className={labelClass}>Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <span
                key={s}
                className="rounded border border-site-border bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-body"
              >
                {s}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      {outcomes && outcomes.length > 0 && (
        <aside className="mt-8 rounded border border-site-border border-l-accent bg-accent-subtle px-5 py-4 [border-left-width:2px]">
          <p className={`${labelClass} text-accent!`}>Highlights</p>
          <ul className="mt-3 space-y-2">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-[14px] leading-relaxed text-ink">
                <span className="mt-[2px] text-accent" aria-hidden>
                  ▸
                </span>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {sections.map((s, i) => (
        <section key={s.heading} className="mt-10">
          <h2 className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] font-medium text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            {s.heading}
          </h2>
          <div className="mt-3 space-y-4 text-[15px] leading-[1.75] text-ink-body">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
