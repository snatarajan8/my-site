export default function ClusterConfig() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        GitOps / Cluster Config
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Feb 2023 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"The GitOps configuration repository is the source of truth for the Kubernetes objects across the company's clusters, reconciled continuously by Flux. It is the largest concentration of my output in any single repo, and a lot of it is the steady, unglamorous work of keeping releases moving."}
        </p>

        <p>
          {"A good share of that is routine version promotion. I've done it often enough that I started automating the part that works out which services need a chart update, rather than doing it by hand each time."}
        </p>

        <p>
          {"The more interesting work is cross-region rollout choreography. Every structural change is walked through environments and regions one at a time, with explicit notes about what is being validated and what to roll back. Larger migrations ran over weeks as a series of small, individually reversible changes, and security-sensitive rollouts moved faster but followed the same step-by-step pattern with no outage."}
        </p>

        <p>
          {"Informer-based caching is a representative example. Each cluster got its own change with resource limits sized to observed production numbers for that environment, because different cluster types carry different load. You don't know the numbers until you've watched the service run after the change."}
        </p>

        <p>
          {"There are plenty of reverts in the history too, some paired with a re-apply after a fix. Each is a tiny diff with a clear description. Fast reverting and an explicit audit trail is how you operate a high-velocity GitOps repo responsibly."}
        </p>
      </div>
    </article>
  );
}
