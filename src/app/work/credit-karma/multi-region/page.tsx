import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Multi-Region & UK Expansion"}
      period={"Feb 2023 – May 2026"}
      scope={"Owner of the UK follow-up for most Falcon work"}
      stack={["Kubernetes", "GCP", "Terraform", "Helm"]}
      lede={"Almost every platform feature has to work in both the US and the UK. I treat the second region as part of the design, not a follow-up."}
      sections={[
              {
                      "heading": "Why it's hard",
                      "body": [
                              "The company operates in both the US and the UK. The challenge isn't just deploying the same config twice — the regions differ in project naming, cluster topology, network paths and regulatory requirements. A change that works cleanly in one region can fail silently in the other for reasons that only surface under real traffic."
                      ]
              },
              {
                      "heading": "What I've owned",
                      "body": [
                              "The UK follow-up for most of what I've shipped on Falcon: regional awareness in the migration tooling, region-specific alerting profiles in the rollout analysis, explicit rollouts of every structural change to UK clusters, and debugging environment-specific bugs that were obvious in hindsight but only manifested there."
                      ]
              },
              {
                      "heading": "Designing for more than one region",
                      "body": [
                              "The multi-datacenter work for Falcon Cloud follows the same discipline. Each deploy targets each datacenter explicitly rather than with wildcards, and certificates are provisioned for every region. The goal is that a second region isn't an afterthought bolted on later."
                      ]
              },
              {
                      "heading": "Working across dependencies",
                      "body": [
                              "When cross-team dependencies slow a UK rollout, the pattern is: merge the US change, document the UK blocker explicitly, and follow up. Waiting indefinitely for another team is worse than shipping the first path and tracking the gap openly."
                      ]
              }
      ]}
    />
  );
}
