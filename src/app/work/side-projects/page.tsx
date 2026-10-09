export default function SideProjects() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Side Projects & Personal Tooling
      </h1>
      <p className="mt-1 text-sm text-zinc-400">2023 – present</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"A few projects that aren't throwaway work — each plays a real role in how I validate platform changes or analyze my own output."}
        </p>

        <p>
          {"A trivial Node.js service that returns bird trivia. Its business value is zero. Its platform value is high: it runs through the full service stack — Falcon-managed deploys, progressive delivery, the standard chart, CI — and I can do things to it that no team would tolerate on a real service. Remove components. Force rollbacks. Break things intentionally to see how the platform responds. Several deploy changes were validated on it before any real service was touched."}
        </p>

        <p>
          {"A Cloud Run sibling of the same service, built specifically to test Falcon Cloud end-to-end before asking any real product team to onboard. It absorbed every early failure — deploy errors, message routing bugs, permission misconfigurations, certificate issues. By the time other teams were asked to use Falcon Cloud, it had already run thousands of deploys."}
        </p>

        <p>
          {"This website started as a personal site and has grown into somewhere I experiment with analyzing my own work over time. One decision I'm glad about: an early version had aggregate metrics that masked the per-change story. When your own dashboard is lying to you, cut the lying part."}
        </p>
      </div>
    </article>
  );
}
