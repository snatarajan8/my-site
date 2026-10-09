export default function FalconService() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Falcon Service (Go Backend)
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Feb 2023 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Falcon Service is the Go backend at the center of the company's deploy and release infrastructure. It runs in every cluster across regions in several modes: the master API that orchestrates deploys, the agent that executes deployments on each cluster, an events processor that drives async pipeline steps, and a catalog refresher that publishes live service state to the internal software catalog."}
        </p>

        <p>
          {"The caching rebuild in 2024–2025 was the most significant structural change I made to the backend. The original approach polled the Kubernetes API server directly on every request, which created unnecessary load and inconsistent behavior when the cache warmed slowly. I replaced it with a cache controller that fronts all reads behind a unified interface, deployed it behind a feature flag, and rolled it out cluster by cluster with resource tuning based on observed metrics. The result is a service that reads cluster state once and serves it from cache."}
        </p>

        <p>
          {"The audit trail gave every team a reliable history of what Falcon did and when. I designed the schema, built the write path with retry-on-startup, added the read APIs, and exposed the data in the frontend. Before this, diagnosing a deploy failure meant digging through logs. Now there is a structured record of every action."}
        </p>

        <p>
          {"In late 2025 I added another mode: the agent that extended Falcon from Kubernetes-only to Cloud Run. It is the same binary, extended rather than forked, so Cloud Run deployments inherit Falcon's existing authentication, audit, and orchestration infrastructure."}
        </p>

        <p>
          {"A few smaller changes worth noting for what they signal about how I treat foundational infrastructure: graceful-shutdown draining so requests stop routing before the pod disappears, consolidated Kubernetes client initialization to remove duplicate overhead, idempotent service registration, and masking of secret values in API responses before they could be logged or returned."}
        </p>
      </div>
    </article>
  );
}
