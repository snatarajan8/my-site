export default function FalconCloud() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Falcon Cloud / Cloud Run
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Dec 2025 – present</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"Before Falcon Cloud, Cloud Run was a gap in the platform. Teams deploying there had no progressive rollouts, no centralized audit trail, and no safety gates — none of the guarantees Kubernetes services already had through Falcon. I extended Falcon to close that gap, so teams that previously had no safe deploy path for Cloud Run now have one."}
        </p>

        <p>
          {"The architecture is cleanly split. An agent running inside the existing Falcon backend handles orchestration, and a separate stateless deployer service executes against the cloud API. The deployer only acts on authenticated, signed messages from the agent — without a valid signature the message is dropped — so it can run with minimal permissions and no persistent state of its own."}
        </p>

        <p>
          {"Two non-obvious constraints shaped the design. The managed messaging layer has retry behavior that can't be configured, so non-retryable errors had to be acknowledged rather than returned as failures to avoid endless redelivery. The platform also enforces a deadline on the first byte of a response, so slow outbound work can't happen before the response is written. The fix was to respond immediately and publish error events asynchronously."}
        </p>

        <p>
          {"Multi-datacenter support is on by default. I used a trivial personal service to absorb early failures before asking real product teams to onboard, and every new action was validated there first."}
        </p>

        <p>
          {"The full stack spans a number of repositories: the agent and deployer, audit storage, key management, messaging, IAM, image attestation, mutual TLS between components, and the frontend controls. Deploy, enable, disable, scale, and audit trail are all wired. Still shipping."}
        </p>
      </div>
    </article>
  );
}
