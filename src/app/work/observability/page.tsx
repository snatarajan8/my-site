export default function Observability() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Observability & Events Pipeline
      </h1>
      <p className="mt-1 text-sm text-zinc-400">May 2023 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"When a service deploys, a lot of systems need to know about it — dashboards, chat notifications, the software catalog, and on-call alerting. The Falcon events pipeline is what makes that work. It's the connective tissue between a deploy action and everything downstream that depends on knowing it happened."}
        </p>

        <p>
          {"The centerpiece is a dedicated Falcon component deployed to every cluster that handles async event processing. Its primary job is feeding Platform Console's software catalog with live service and environment metadata — the source of truth for what is running where. Without it, the catalog goes stale and teams lose confidence in it. I built the messaging, permissions, and receiver code that make this work across all environments."}
        </p>

        <p>
          {"The observability integration gives teams deploy-correlated visibility. Deploy events flow into the monitoring system, including canary weight data from Argo Rollouts, so dashboards show progressive rollout progress over time, not just a binary before/after. When an on-call engineer is investigating a regression, they can see exactly when a canary promoted and what the traffic weight was at each stage."}
        </p>

        <p>
          {"Notification routing expanded as Falcon's surface area grew: failure notifications that were previously going nowhere, ticket and chat notifications for Cloud Run actions, new event types for other teams, and fixes to ambiguous messages by deriving context from configuration rather than brittle string matching. Each addition came from a real gap someone noticed."}
        </p>
      </div>
    </article>
  );
}
