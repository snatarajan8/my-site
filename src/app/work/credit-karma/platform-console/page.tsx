import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Platform Console"}
      period={"Mar 2023 – May 2026"}
      scope={"Owner of the backend, frontend and workflow library"}
      stack={["TypeScript", "Node", "React", "Postgres"]}
      lede={"An internal workflow engine: teams fill out a form and the engine coordinates the calls across systems, tracking progress and SLAs."}
      outcomes={["Teams request environments and onboarding through a form rather than a ticket queue", "SLA alerts are deduplicated, limited to business hours, and routed to parent owners", "A Falcon-specific integration generalized so other teams can use it"]}
      sections={[
              {
                      "heading": "What it is",
                      "body": [
                              "When a team needs to provision a new environment, onboard a service or run a compliance-gated change, they fill out a form and the engine coordinates the calls across Falcon, cloud services and other systems automatically. It tracks progress, enforces SLAs, alerts owners when runs are stuck and provides controls for managing in-flight workflows. I own the Node/TypeScript backend, the React frontend and the workflow definitions library."
                      ]
              },
              {
                      "heading": "SLA alerting",
                      "body": [
                              "This needed the most sustained iteration. A control loop polls for runs approaching or past their SLA and fires notifications, but doing that naively means the same alert fires on every cycle. I added deduplication so each alert fires once, business-hours-only filtering so engineers aren't paged at midnight for non-critical overruns, and propagation of child-workflow alerts to parent owners so nothing gets lost in a multi-step run. Each iteration came from a real complaint from a real team."
                      ]
              },
              {
                      "heading": "Catalog sources",
                      "body": [
                              "The piece I'm most satisfied with. Workflow form inputs can be backed by live Falcon metadata — real environment and service names rather than hardcoded values that rot as infrastructure changes. I extended this to be generic so any team can wire their own data into form inputs without modifying the engine."
                      ]
              },
              {
                      "heading": "Other contributions",
                      "body": [
                              "User-approval gates for compliance-sensitive workflows, workflow restart from a failed state, a recheck-status control for runs stuck in terminal failure, and a custom database aggregate that combines workflow statuses inside the query. Most engineers don't reach for database aggregates in application code, but here the data was already at the database and pulling it to the application layer would have been the wrong call."
                      ]
              }
      ]}
    />
  );
}
