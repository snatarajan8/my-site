export default function DbMigrations() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        DB Migration Tooling
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Mar 2023 – May 2025</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Running database migrations safely inside a deploy pipeline is harder than it looks. The migration job needs regional awareness so each region connects to the right databases, correct workload identity so it runs with the right service account, and credentials pulled from a secret manager rather than hardcoded values. If any of this drifts between releases, the migration fails or runs with the wrong identity — quietly, in production."}
        </p>

        <p>
          {"Falcon's DB migration support handles MySQL and Spanner across regions. It covers the chart that renders the migration job, the wiring inside the backend, and the GitOps configuration, and I've owned all three layers. Teams get regional awareness, secret lookup, and identity management without having to wire any of it themselves."}
        </p>

        <p>
          {"Spanner support was the hardest part to land. I introduced it behind a feature flag, adapted the chart, and then spent months working through region-specific edge cases that only surfaced in production, where each fix revealed the next."}
        </p>

        <p>
          {"The most important structural fix replaced a write-once identity check with a level-triggered reconciliation loop. The old design skipped writing a service account annotation if one already existed, so it could drift silently after the first write. The new design re-applies it on every release regardless of prior state — it re-owns the configuration every time rather than assuming it is still correct."}
        </p>
      </div>
    </article>
  );
}
