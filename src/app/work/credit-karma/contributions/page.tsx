import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Cross-Team Contributions"}
      period={"2023 – 2026"}
      scope={"Targeted fixes in areas owned by other teams"}
      stack={["CI", "Terraform", "Argo Rollouts"]}
      lede={"Small changes outside my own area, each made because something was blocked or a capability needed real-world proof."}
      sections={[
              {
                      "heading": "Unblocking shared tooling",
                      "body": [
                              "Fixed a broken build in a shared tooling repo after an infrastructure cutover. The owning team was busy and the break was blocking other people. A one-line fix, unblocked immediately."
                      ]
              },
              {
                      "heading": "Proving the tooling on real config",
                      "body": [
                              "Applied the reliability tooling to another team's production rollout configuration — the first real-world demonstration of what auto-generated progressive delivery analysis looks like on production config, rather than just in documentation."
                      ]
              },
              {
                      "heading": "Enabling the platform",
                      "body": [
                              "Enabled the cloud APIs the Cloud Run work depended on with a one-line infrastructure change. A small diff with disproportionate impact — without it, none of that work could have run in production."
                      ]
              }
      ]}
    />
  );
}
