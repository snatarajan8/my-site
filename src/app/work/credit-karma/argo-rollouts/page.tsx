import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Argo Rollouts & Progressive Delivery"}
      period={"Feb 2023 – Apr 2026"}
      scope={"Owner of analysis templates, controller configuration and monitoring"}
      stack={["Argo Rollouts", "Kubernetes", "Helm", "New Relic"]}
      lede={"Progressive delivery is one of the key safety mechanisms in the deploy path. I work on the pieces that make it configurable for service teams and observable for the platform team."}
      outcomes={["Service teams can tune their own analysis thresholds and failure conditions without touching platform-owned config", "The rollout controller has its own health metrics and alerts, so the platform team hears about failures before service teams do"]}
      sections={[
              {
                      "heading": "Context",
                      "body": [
                              "Argo Rollouts handles progressive delivery for Kubernetes services — a new version is sent to a small percentage of traffic, analyzed against real metrics, and either promoted or aborted before it reaches all users. For a platform serving millions of people, this is one of the most important safety mechanisms available. My work spans the analysis templates, the controller configuration and the shared deployment chart that services build on."
                      ]
              },
              {
                      "heading": "Namespace-scoped analysis",
                      "body": [
                              "The most impactful change was moving from cluster-scoped analysis templates to namespace-scoped ones. Cluster-scoped resources can't be templated per namespace, which meant services couldn't customize their analysis without forking shared config. Namespace-scoped templates let every service team tune thresholds, failure conditions and metric queries without touching platform-owned resources."
                      ]
              },
              {
                      "heading": "Operating the controller",
                      "body": [
                              "I own monitoring for the controller itself. It is foundational enough that it needs its own alerting loop — if it goes down, deploys stall silently. I added health metrics and alerts so the platform team hears about controller failures before any service team notices deploys aren't moving."
                      ]
              },
              {
                      "heading": "In flight",
                      "body": [
                              "Current work is around cleaning up background analysis runs once a rollout fully promotes, so finished rollouts don't leave unnecessary work running. It's the kind of change where 'looks correct in review' isn't enough, so it is validated in a staging environment first."
                      ]
              }
      ]}
    />
  );
}
