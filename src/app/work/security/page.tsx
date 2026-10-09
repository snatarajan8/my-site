export default function Security() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Initiative
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Security: mTLS & KMS-signed Deploys
      </h1>
      <p className="mt-1 text-sm text-zinc-400">Jan 2026 – May 2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          {"For most of Falcon's history, communication between components relied on network-level trust. The master could receive instructions from any process that could reach its API, and a message on a topic would be acted on by whoever was listening. That's workable in a tightly controlled internal network, but it doesn't hold as a platform's footprint grows. Two security overhauls ran in parallel through early 2026 to address this."}
        </p>

        <p>
          {"Signed messages for Falcon Cloud: every message the agent publishes carries a cryptographic signature generated at publish time using a managed key service. The deployer verifies the signature before executing any action, and anything without a valid signature from the known key is dropped. I set up the keys, wired signing into the backend, and implemented verification in the deployer. A signing-algorithm mismatch between the two sides was caught in review, before production."}
        </p>

        <p>
          {"Mutual TLS between the control plane and the cloud agent: certificates are issued by a managed certificate authority with a restricted allowlist, handled automatically in-cluster, and enforced on every connection. The rollout was staged — test environments first, then production — with each step gated on the previous landing clean and the connection verified before proceeding."}
        </p>

        <p>
          {"Earlier security work in 2024: moved migration secrets out of chart values into a secret manager behind a feature flag, then rolled that out to production, and added image attestation requirements so Cloud Run only accepts images attested as part of the build process."}
        </p>
      </div>
    </article>
  );
}
