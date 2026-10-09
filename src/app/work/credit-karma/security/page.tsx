import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Security: mTLS & KMS-signed Deploys"}
      period={"Jan 2026 – May 2026"}
      scope={"Two parallel overhauls, from design through staged rollout"}
      stack={["Cloud KMS", "mTLS", "cert-manager", "Secret Manager", "Binary Authorization"]}
      lede={"Added signed deploy messages and mutual TLS to the Falcon Cloud path, so components no longer rely on network position alone."}
      outcomes={["The Cloud Run deployer only acts on messages it can verify", "Mutual TLS enforced on connections from the cloud agent", "Staged rollout with each step verified before the next"]}
      sections={[
              {
                      "heading": "Motivation",
                      "body": [
                              "For most of Falcon's history, communication between components relied on network-level trust. The master could receive instructions from any process that could reach its API, and a message on a topic would be acted on by whoever was listening. That's workable in a tightly controlled internal network, but it doesn't hold as a platform's footprint grows. Two security overhauls ran in parallel through early 2026 to address this."
                      ]
              },
              {
                      "heading": "Signed deploy messages",
                      "body": [
                              "Every message the Falcon Cloud agent publishes carries a cryptographic signature generated at publish time using a managed key service. The deployer verifies the signature before executing any action, and anything without a valid signature from the known key is dropped. I set up the keys, wired signing into the backend and implemented verification in the deployer. A signing-algorithm mismatch between the two sides was caught in review, before production."
                      ]
              },
              {
                      "heading": "Mutual TLS",
                      "body": [
                              "Certificates are issued by a managed certificate authority with a restricted allowlist, handled automatically in-cluster, and enforced on every connection. The rollout was staged — test environments first, then production — with each step gated on the previous landing clean and the connection verified before proceeding."
                      ]
              },
              {
                      "heading": "Earlier work (2024)",
                      "body": [
                              "Moved migration secrets out of chart values into a secret manager behind a feature flag, then rolled that out to production. Added image attestation requirements so Cloud Run only accepts images attested as part of the build process."
                      ]
              }
      ]}
    />
  );
}
