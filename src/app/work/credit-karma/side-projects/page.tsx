import WorkArticle from "@/components/WorkArticle";

export default function Page() {
  return (
    <WorkArticle
      title={"Side Projects & Personal Tooling"}
      period={"2023 – present"}
      scope={"Personal tooling that supports my platform work"}
      stack={["Node.js", "Cloud Run", "Next.js"]}
      lede={"Small projects with a real job: validating platform changes safely, and keeping myself honest about my own work."}
      sections={[
              {
                      "heading": "A canary with zero business value",
                      "body": [
                              "A trivial Node.js service that returns bird trivia. Its platform value is high: it runs through the full service stack — Falcon-managed deploys, progressive delivery, the standard chart, CI — and I can do things to it that no team would tolerate on a real service. Remove components. Force rollbacks. Break things intentionally to see how the platform responds. Several deploy changes were validated on it before any real service was touched."
                      ]
              },
              {
                      "heading": "The Cloud Run counterpart",
                      "body": [
                              "A Cloud Run sibling of the same service, built specifically to test Falcon Cloud end-to-end before asking any real product team to onboard. It absorbed every early failure — deploy errors, message routing bugs, permission misconfigurations, certificate issues. By the time other teams were asked to use Falcon Cloud, it had already run thousands of deploys."
                      ]
              },
              {
                      "heading": "This website",
                      "body": [
                              "Started as a personal site and has grown into somewhere I experiment with analyzing my own work over time. One decision I'm glad about: an early version had aggregate metrics that masked the per-change story. When your own dashboard is lying to you, cut the lying part."
                      ]
              }
      ]}
    />
  );
}
