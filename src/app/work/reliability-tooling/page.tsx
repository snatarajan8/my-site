export default function ReliabilityTooling() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Reliability Tooling / dive CLI
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Sep 2024 – Feb 2025</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Setting up progressive delivery analysis for a service used to mean guessing at thresholds. An engineer would look at their service's latency and error rate, pick numbers that felt reasonable, and hope. Thresholds set too tight abort healthy canaries; thresholds set too loose let bad deploys pass silently. dive solves this by reading from production data instead of intuition."}
        </p>

        <p>
          {"The tool is a Go binary with a terminal UI. You give it a service and component, it queries the monitoring system for real latency and error-rate distributions, groups endpoints by traffic volume, sets thresholds from observed baselines, and writes the analysis steps directly into your rollout configuration. What used to be a manual exercise requiring monitoring and Argo Rollouts expertise is now a quick CLI command."}
        </p>

        <p>
          {"I built it as a complete product: the binary, a container image, a plugin so engineers can install it from any service repo, and documentation. The plugin handles credentials, image pulling, and volume mounts — the kind of friction that kills adoption if left to the caller. I also ran it against another team's real production configuration to demonstrate the output."}
        </p>

        <p>
          {"The impact is most visible for teams setting up progressive delivery for the first time. They get a complete, calibrated analysis spec ready to commit, rather than a blank template and a guess."}
        </p>
      </div>
    </article>
  );
}
