import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"DB Migration Tooling"}
      period={"Mar 2023 – May 2025"}
      scope={"All three layers: chart, backend wiring and GitOps configuration"}
      stack={["Go", "Helm", "MySQL", "Spanner", "Secret Manager", "Workload Identity"]}
      lede={"Tooling for running schema changes as part of the deploy pipeline, across regions and database engines."}
      outcomes={["Teams get regional awareness, secret lookup and identity management without wiring them up themselves", "Identity bindings are re-applied on every release, so they no longer drift silently"]}
      sections={[
              {
                      "heading": "The problem",
                      "body": [
                              "Running database migrations safely inside a deploy pipeline is harder than it looks. The migration job needs regional awareness so each region connects to the right databases, correct workload identity so it runs with the right service account, and credentials pulled from a secret manager rather than hardcoded values. If any of this drifts between releases, the migration fails or runs with the wrong identity — quietly, in production."
                      ]
              },
              {
                      "heading": "What I own",
                      "body": [
                              "Falcon's DB migration support handles MySQL and Spanner across regions. It covers the chart that renders the migration job, the wiring inside the backend and the GitOps configuration, and I've owned all three layers."
                      ]
              },
              {
                      "heading": "Spanner support",
                      "body": [
                              "The hardest part to land. I introduced it behind a feature flag, adapted the chart, and then spent months working through region-specific edge cases that only surfaced in production, where each fix revealed the next."
                      ]
              },
              {
                      "heading": "Level-triggered reconciliation",
                      "body": [
                              "The most important structural fix replaced a write-once identity check with a reconciliation loop. The old design skipped writing a service account annotation if one already existed, so it could drift silently after the first write. The new design re-applies it on every release regardless of prior state — it re-owns the configuration every time rather than assuming it is still correct."
                      ]
              }
      ]}
    />
  );
}
