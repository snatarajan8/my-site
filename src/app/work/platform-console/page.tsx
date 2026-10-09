export default function PlatformConsole() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Platform Console
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Mar 2023 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Platform Console is an internal workflow engine for multi-system operations. When a team needs to provision a new environment, onboard a service, or run a compliance-gated change, they don't file tickets and wait — they fill out a form, and the engine coordinates the calls across Falcon, cloud services, and other systems automatically. It tracks progress, enforces SLAs, alerts owners when runs are stuck, and provides controls for managing in-flight workflows. I own the Node/TypeScript backend, the React frontend, and the workflow definitions library."}
        </p>

        <p>
          {"The SLA alerting system is the piece that required the most sustained iteration. A control loop polls for runs approaching or past their SLA and fires notifications, but doing that naively means the same alert fires on every cycle. I added deduplication so each alert fires once, business-hours-only filtering so engineers aren't paged at midnight for non-critical overruns, and propagation of child-workflow alerts to parent owners so nothing gets lost in a multi-step run. Each iteration came from a real complaint from a real team."}
        </p>

        <p>
          {"The catalog-source system is the piece I'm most satisfied with. Workflow form inputs can be backed by live Falcon metadata — real environment and service names rather than hardcoded values that rot as infrastructure changes. I extended this to be generic so any team can wire their own data into form inputs without modifying the engine. It turned a Falcon-specific integration into a platform capability."}
        </p>

        <p>
          {"Other contributions: user-approval gates for compliance-sensitive workflows, workflow restart from a failed state, a recheck-status control for runs stuck in terminal failure, and a custom database aggregate that combines workflow statuses inside the query. Most engineers don't reach for database aggregates in application code, but here the data was already at the database and pulling it to the application layer would have been the wrong call."}
        </p>
      </div>
    </article>
  );
}
