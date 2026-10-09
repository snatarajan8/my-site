import Link from "next/link";
import { getInitiatives } from "@/lib/work";

const stats = [
  { value: "3+ yrs", label: "Primary engineer on Falcon" },
  { value: "2", label: "Regions: US and UK" },
  { value: "2", label: "Runtimes: Kubernetes and Cloud Run" },
  { value: "4", label: "Layers owned: backend, frontend, GitOps, tooling" },
];

const practices = [
  {
    title: "Flag first",
    body: "Every structural change ships behind a feature flag. The flag stays until the rollout is complete and the old path is dead.",
  },
  {
    title: "Prove it on a canary",
    body: "A trivial personal service runs through every platform code path, so I break things there before any real service sees a change.",
  },
  {
    title: "Write the why",
    body: "PR descriptions carry a Summary, a Why, a Risk and a Testing section. Writing the why forces you to notice when it is weak.",
  },
];

const tech = [
  { label: "Languages", items: "Go (4+ years in production), TypeScript / Node, Python, SQL (Postgres, Spanner)" },
  { label: "Platform", items: "Kubernetes (controllers, informers, CRDs, Helm, cert-manager), Argo Rollouts, Flux-style GitOps" },
  { label: "Cloud", items: "GCP (Cloud Run, Pub/Sub, Spanner, KMS, IAM, Secret Manager), Terraform, CI pipelines" },
  { label: "Observability", items: "New Relic: NRQL, custom events, alerts, tracing" },
];

const mono = "font-mono text-[10.5px] font-medium uppercase tracking-[0.12em]";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 font-mono! text-[10.5px]! font-medium! uppercase tracking-[0.12em] text-ink-muted!">
      {children}
      <span className="h-px flex-1 bg-site-border" />
    </h2>
  );
}

export default function Work() {
  const initiatives = getInitiatives("credit-karma");
  const featured = initiatives.slice(0, 3);
  const rest = initiatives.slice(3);

  return (
    <article className="max-w-3xl pb-8">
      <Link
        href="/work"
        className="font-mono text-[11px] text-ink-muted transition-colors hover:text-accent"
      >
        ← All work
      </Link>

      <p className="mt-8 uppercase">Software Engineering</p>
      <h1 className="mt-2">Credit Karma</h1>
      <p className="mt-2 font-mono text-[12px] text-ink-muted">
        Software Engineer · 2023 – present · Primary engineer on Falcon
      </p>

      <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-ink">
        Falcon is Credit Karma&apos;s internal platform for deploying and
        releasing services. Kubernetes deployments flow through it —
        progressive rollouts, database migrations, multi-region deployments,
        and the software catalog engineers use to see what&apos;s running where.
      </p>
      <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-ink-body">
        I own the Go backend, the React frontend, the GitOps infrastructure,
        the workflow engine teams use to provision environments, and the
        reliability tooling for progressive delivery. When Falcon needs a new
        deploy target, a new safety guarantee or a new automation, I build it.
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded border border-site-border bg-site-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg-elevated px-4 py-4">
            <dd
              className="text-ink"
              style={{
                fontFamily: "var(--font-fraunces), Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              {s.value}
            </dd>
            <dt className="mt-1 text-[12px] leading-snug text-ink-muted">{s.label}</dt>
          </div>
        ))}
      </dl>

      <section className="mt-12">
        <SectionLabel>Selected work</SectionLabel>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featured.map((f) => (
            <Link
              key={f.slug}
              href={`/work/credit-karma/${f.slug}`}
              className="group flex flex-col rounded border border-site-border bg-bg-elevated p-4 transition-colors hover:border-accent hover:bg-bg-hover"
            >
              <span className="font-mono text-[10.5px] text-ink-muted">{f.date}</span>
              <span
                className="mt-2 text-ink"
                style={{
                  fontFamily: "var(--font-fraunces), Georgia, serif",
                  fontSize: "1.0625rem",
                  fontWeight: 500,
                  lineHeight: 1.25,
                }}
              >
                {f.title}
              </span>
              <span className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-body">
                {f.summary}
              </span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {f.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-site-border px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionLabel>More initiatives</SectionLabel>
        <ul className="mt-2">
          {rest.map((r) => (
            <li key={r.slug} className="border-b border-site-border">
              <Link
                href={`/work/credit-karma/${r.slug}`}
                className="group grid items-baseline gap-x-6 gap-y-1 py-4 transition-colors hover:bg-bg-elevated sm:grid-cols-[11rem_1fr] sm:px-2"
              >
                <span>
                  <span className="block text-[14px] font-medium text-ink group-hover:text-accent">
                    {r.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10.5px] text-ink-muted">
                    {r.date}
                  </span>
                </span>
                <span className="text-[13px] leading-relaxed text-ink-body">{r.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <SectionLabel>How I work</SectionLabel>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {practices.map((p) => (
            <div key={p.title}>
              <h3 className="text-[14px] font-medium text-ink">{p.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-body">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionLabel>Tech</SectionLabel>
        <dl className="mt-4 divide-y divide-site-border border-y border-site-border">
          {tech.map((t) => (
            <div key={t.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
              <dt className={`${mono} text-ink-muted sm:pt-0.5`}>{t.label}</dt>
              <dd className="text-[13px] leading-relaxed text-ink-body">{t.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
