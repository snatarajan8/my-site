export default function Contributions() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Cross-Team Contributions
      </h1>
      <p className="mt-1 text-sm text-zinc-400">2023 – 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"A handful of contributions in areas owned by other teams. None are large changes, but each one had a concrete reason behind it."}
        </p>

        <p>
          {"Fixed a broken build in a shared tooling repo after an infrastructure cutover. The owning team was busy and the break was blocking other people. A one-line fix, unblocked immediately."}
        </p>

        <p>
          {"Applied the reliability tooling to another team's production rollout configuration — the first real-world demonstration of what auto-generated progressive delivery analysis looks like on production config, rather than just in documentation."}
        </p>

        <p>
          {"Enabled the cloud APIs the Cloud Run work depended on with a one-line infrastructure change. A small diff with disproportionate impact — without it, none of that work could have run in production."}
        </p>
      </div>
    </article>
  );
}
