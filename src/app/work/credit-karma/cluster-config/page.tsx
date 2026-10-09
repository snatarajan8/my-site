import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"GitOps / Cluster Config"}
      period={"Feb 2023 – May 2026"}
      scope={"Largest single concentration of my output"}
      stack={["Flux", "Helm", "Kubernetes", "CI"]}
      lede={"The GitOps repository is the source of truth for cluster state. I use it as the delivery mechanism for every structural change, rolled out one environment at a time."}
      outcomes={["Larger migrations delivered as series of small, individually reversible changes", "Resource sizing driven by observed production data per cluster type", "Reverts are quick and leave an explicit audit trail"]}
      sections={[
              {
                      "heading": "Context",
                      "body": [
                              "The configuration repository is the source of truth for the Kubernetes objects across the company's clusters, reconciled continuously by Flux. A good share of my work there is the steady, unglamorous work of keeping releases moving. I've done routine version promotion often enough that I started automating the part that works out which services need a chart update, rather than doing it by hand each time."
                      ]
              },
              {
                      "heading": "Rollout choreography",
                      "body": [
                              "Every structural change is walked through environments and regions one at a time, with explicit notes about what is being validated and what to roll back. Larger migrations ran over weeks as a series of small, individually reversible changes, and security-sensitive rollouts moved faster but followed the same step-by-step pattern with no outage."
                      ]
              },
              {
                      "heading": "Worked example: informers",
                      "body": [
                              "Informer-based caching is a representative example. Each cluster got its own change with resource limits sized to observed production numbers for that environment, because different cluster types carry different load. You don't know the numbers until you've watched the service run after the change."
                      ]
              },
              {
                      "heading": "Reverts as a feature",
                      "body": [
                              "There are plenty of reverts in the history, some paired with a re-apply after a fix. Each is a tiny diff with a clear description. Fast reverting and an explicit audit trail is how you operate a high-velocity GitOps repo responsibly."
                      ]
              }
      ]}
    />
  );
}
