import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Reliability Tooling / dive CLI"}
      period={"Sep 2024 – Feb 2025"}
      scope={"Designed, built and shipped end to end as a product"}
      stack={["Go", "Bubble Tea", "Docker", "Python", "New Relic"]}
      lede={"dive replaces guessing at canary thresholds with thresholds calculated from production data."}
      outcomes={["A manual exercise that needed monitoring and Argo expertise is now a CLI command", "First-time adopters get a calibrated analysis spec to start from"]}
      sections={[
              {
                      "heading": "The problem",
                      "body": [
                              "Setting up progressive delivery analysis for a service used to mean guessing at thresholds. An engineer would look at their service's latency and error rate, pick numbers that felt reasonable, and hope. Thresholds set too tight abort healthy canaries; thresholds set too loose let bad deploys pass silently."
                      ]
              },
              {
                      "heading": "How it works",
                      "body": [
                              "A Go binary with a terminal UI. You give it a service and component, and it queries the monitoring system for real latency and error-rate distributions, groups endpoints by traffic volume, sets thresholds from observed baselines and writes the analysis steps directly into your rollout configuration."
                      ]
              },
              {
                      "heading": "Shipped as a product",
                      "body": [
                              "The binary, a container image, a plugin so engineers can install it from any service repo, and documentation. The plugin handles credentials, image pulling and volume mounts — the kind of friction that kills adoption if left to the caller. I also ran it against another team's real production configuration to demonstrate the output."
                      ]
              },
              {
                      "heading": "Impact",
                      "body": [
                              "Most visible for teams setting up progressive delivery for the first time. They get a complete, calibrated spec ready to commit, rather than a blank template and a guess."
                      ]
              }
      ]}
    />
  );
}
