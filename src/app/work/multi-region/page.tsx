export default function MultiRegion() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Multi-Region & UK Expansion
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Feb 2023 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"The company operates in both the US and the UK, and almost every Falcon feature has to work in both. The challenge isn't just deploying the same config twice — the regions differ in project naming, cluster topology, network paths, and regulatory requirements. A change that works cleanly in one region can fail silently in the other for reasons that only surface under real traffic."}
        </p>

        <p>
          {"I've owned the UK follow-up for most of what I've shipped on Falcon: regional awareness in the migration tooling, region-specific alerting profiles in the rollout analysis, explicit rollouts of every structural change to UK clusters, and debugging environment-specific bugs that were obvious in hindsight but only manifested there."}
        </p>

        <p>
          {"The multi-datacenter work for Falcon Cloud follows the same discipline. Each deploy targets each datacenter explicitly rather than with wildcards, and certificates are provisioned for every region. The goal is that a second region isn't an afterthought bolted on later — it's part of the initial design."}
        </p>

        <p>
          {"When cross-team dependencies slow a UK rollout, the pattern is: merge the US change, document the UK blocker explicitly, and follow up. Waiting indefinitely for another team is worse than shipping the first path and tracking the gap openly."}
        </p>
      </div>
    </article>
  );
}
