export default function ArgoRollouts() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Argo Rollouts & Progressive Delivery
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Feb 2023 – Apr 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Argo Rollouts handles progressive delivery for Kubernetes services — a new version is sent to a small percentage of traffic, analyzed against real metrics, and either promoted or aborted before it reaches all users. For a platform serving millions of people, this is one of the most important safety mechanisms available. My work spans the analysis templates, the controller configuration, and the shared deployment chart that services build on."}
        </p>

        <p>
          {"The most impactful change was moving from cluster-scoped analysis templates to namespace-scoped ones. Cluster-scoped resources can't be templated per namespace, which meant services couldn't customize their analysis without forking shared config. Namespace-scoped templates let every service team tune their own thresholds, failure conditions, and metric queries without touching platform-owned resources."}
        </p>

        <p>
          {"I also own monitoring for the controller itself. It is foundational enough that it needs its own alerting loop — if it goes down, deploys stall silently. I added health metrics and alerts so the platform team hears about controller failures before any service team notices deploys aren't moving."}
        </p>

        <p>
          {"Current work is around cleaning up background analysis runs once a rollout fully promotes, so finished rollouts don't leave unnecessary work running. It's the kind of change where 'looks correct in review' isn't enough, so it is validated in a staging environment first."}
        </p>
      </div>
    </article>
  );
}
