import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Falcon Cloud / Cloud Run"}
      period={"Dec 2025 – present"}
      scope={"Design and delivery, largely solo, across several repositories"}
      stack={["Go", "Cloud Run", "Pub/Sub", "Cloud KMS", "Spanner", "Terraform", "React"]}
      lede={"Extended Falcon from Kubernetes-only to Cloud Run, giving teams progressive rollouts, a central audit trail and authenticated deploys where they previously had no safe path."}
      outcomes={["Cloud Run services now get the same progressive rollouts and audit trail as Kubernetes services", "The deployer is stateless and acts only on signed, authenticated messages", "Multi-datacenter by default, validated on a canary service before any product team onboarded"]}
      sections={[
              {
                      "heading": "The problem",
                      "body": [
                              "Before Falcon Cloud, Cloud Run was a gap in the platform. Teams deploying there had no progressive rollouts, no centralized audit trail and no safety gates — none of the guarantees Kubernetes services already had through Falcon."
                      ]
              },
              {
                      "heading": "Architecture",
                      "body": [
                              "The design is cleanly split. An agent running inside the existing Falcon backend handles orchestration, and a separate stateless deployer service executes against the cloud API. The deployer only acts on authenticated, signed messages from the agent — without a valid signature the message is dropped — so it can run with minimal permissions and no persistent state of its own."
                      ]
              },
              {
                      "heading": "Constraints that shaped it",
                      "body": [
                              "The managed messaging layer has retry behavior that can't be configured, so non-retryable errors had to be acknowledged rather than returned as failures, to avoid endless redelivery. The platform also enforces a deadline on the first byte of a response, so slow outbound work can't happen before the response is written. The fix was to respond immediately and publish error events asynchronously."
                      ]
              },
              {
                      "heading": "De-risking the rollout",
                      "body": [
                              "Multi-datacenter support is on by default. I used a trivial personal service to absorb early failures before asking real product teams to onboard, and every new action was validated there first."
                      ]
              },
              {
                      "heading": "Scope",
                      "body": [
                              "The full stack spans a number of repositories: the agent and deployer, audit storage, key management, messaging, IAM, image attestation, mutual TLS between components and the frontend controls. Deploy, enable, disable, scale and audit trail are all wired. Still shipping."
                      ]
              }
      ]}
    />
  );
}
