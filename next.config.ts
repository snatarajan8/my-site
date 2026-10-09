import type { NextConfig } from "next";

// Initiative pages moved under the employer folder; keep old URLs working.
const movedWorkPages = ["argo-rollouts", "cluster-config", "contributions", "db-migrations", "falcon-cloud", "falcon-service", "multi-region", "observability", "platform-console", "reliability-tooling", "security", "side-projects"];

const nextConfig: NextConfig = {
  async redirects() {
    return movedWorkPages.map((slug) => ({
      source: `/work/${slug}`,
      destination: `/work/credit-karma/${slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
