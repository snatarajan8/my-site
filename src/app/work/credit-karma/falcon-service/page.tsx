import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Falcon Service (Go Backend)"}
      period={"Feb 2023 – May 2026"}
      scope={"Primary engineer on the backend and its architecture"}
      stack={["Go", "Kubernetes", "Helm", "Spanner", "Pub/Sub"]}
      lede={"The Go backend at the center of the company's deploy and release infrastructure, running in every cluster across regions. Major pieces of my work on it: a caching rebuild, a structured audit trail and support for a second runtime."}
      outcomes={["Cluster state is served from a cache, reducing direct load on the Kubernetes API server", "Deploy actions are recorded in a structured audit trail", "The same binary now supports both Kubernetes and Cloud Run"]}
      sections={[
              {
                      "heading": "What it does",
                      "body": [
                              "Falcon Service runs in several modes: the master API that orchestrates deploys, the agent that executes deployments on each cluster, an events processor that drives async pipeline steps, and a catalog refresher that publishes live service state to the internal software catalog."
                      ]
              },
              {
                      "heading": "Caching rebuild (2024–2025)",
                      "body": [
                              "The original approach polled the Kubernetes API server directly on every request, which created unnecessary load and inconsistent behavior when the cache warmed slowly. I replaced it with a cache controller that fronts all reads behind a unified interface, deployed it behind a feature flag, and rolled it out cluster by cluster with resource tuning based on observed metrics."
                      ]
              },
              {
                      "heading": "Audit trail",
                      "body": [
                              "I designed the schema, built the write path with retry-on-startup, added the read APIs and exposed the data in the frontend. Before this, diagnosing a deploy failure meant digging through logs. Now there is a structured record of every action."
                      ]
              },
              {
                      "heading": "Extending to Cloud Run",
                      "body": [
                              "In late 2025 I added another mode: the agent that extended Falcon from Kubernetes-only to Cloud Run. It is the same binary, extended rather than forked, so Cloud Run deployments inherit Falcon's existing authentication, audit and orchestration infrastructure."
                      ]
              },
              {
                      "heading": "Operational hardening",
                      "body": [
                              "Smaller changes that show how I treat foundational infrastructure: graceful-shutdown draining so requests stop routing before the pod disappears, consolidated Kubernetes client initialization to remove duplicate overhead, idempotent service registration, and masking of secret values in API responses before they could be logged or returned."
                      ]
              }
      ]}
    />
  );
}
