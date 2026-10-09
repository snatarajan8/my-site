import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Observability & Events Pipeline"}
      period={"May 2023 – May 2026"}
      scope={"The events pipeline, end to end"}
      stack={["Pub/Sub", "Go", "New Relic", "Cloud Functions", "Slack"]}
      lede={"The connective tissue between a deploy and everything downstream that needs to know it happened: dashboards, chat, the software catalog and on-call."}
      outcomes={["The software catalog is fed live service and environment metadata", "Dashboards show canary progress over time", "Notification gaps closed as they were found"]}
      sections={[
              {
                      "heading": "Why it matters",
                      "body": [
                              "When a service deploys, a lot of systems need to know about it — dashboards, chat notifications, the software catalog and on-call alerting. The Falcon events pipeline is what makes that work."
                      ]
              },
              {
                      "heading": "The events processor",
                      "body": [
                              "A dedicated Falcon component deployed to every cluster handles async event processing. Its primary job is feeding Platform Console's software catalog with live service and environment metadata — the source of truth for what is running where. Without it, the catalog goes stale and teams lose confidence in it. I built the messaging, permissions and receiver code that make this work across all environments."
                      ]
              },
              {
                      "heading": "Deploy-correlated visibility",
                      "body": [
                              "Deploy events flow into the monitoring system, including canary weight data from Argo Rollouts, so dashboards show progressive rollout progress over time. When an on-call engineer is investigating a regression, they can see exactly when a canary promoted and what the traffic weight was at each stage."
                      ]
              },
              {
                      "heading": "Notification routing",
                      "body": [
                              "Routing expanded as Falcon's surface area grew: failure notifications that were previously going nowhere, ticket and chat notifications for Cloud Run actions, new event types for other teams, and fixes to ambiguous messages by deriving context from configuration rather than brittle string matching. Each addition came from a real gap someone noticed."
                      ]
              }
      ]}
    />
  );
}
