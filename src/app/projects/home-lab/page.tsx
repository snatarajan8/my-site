export default function HomeLab() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Project
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        Home Lab
      </h1>
      <p className="mt-1 text-sm text-zinc-400">2026</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          A home lab built around a &ldquo;Hardened Docker&rdquo; model on a Ryzen Halo
          host. The goal is stable, performant services with real security
          discipline &mdash; not just running containers, but running them properly.
        </p>

        <h2 className="mt-10 mb-2">The Host</h2>
        <div className="space-y-4">
          <p>
            The Ryzen Halo runs a lightweight Linux distro with Docker and Docker
            Compose. It&apos;s a dedicated box &mdash; no desktop environment, no
            unnecessary packages. Tailscale handles mesh networking across devices,
            giving secure remote access without port forwarding or VPN headaches.
          </p>
        </div>

        <h2 className="mt-10 mb-2">Hardened Docker</h2>
        <div className="space-y-4">
          <p>
            Docker&apos;s daemon runs as root, which means a container escape is a full
            compromise. The fix isn&apos;t avoiding Docker &mdash; it&apos;s layering security
            inside every compose file:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <span className="text-zinc-800">Non-root user identities</span> &mdash;
              every service runs as a dedicated low-privilege UID
            </li>
            <li>
              <span className="text-zinc-800">Capability stripping</span> &mdash;
              <code className="text-zinc-800">cap_drop: [ALL]</code>, then only
              adding back what each service actually needs
            </li>
            <li>
              <span className="text-zinc-800">Read-only mounts</span> &mdash;
              config files and static assets mounted with <code className="text-zinc-800">:ro</code>
            </li>
            <li>
              <span className="text-zinc-800">Network segmentation</span> &mdash;
              isolated Docker networks per functional tier
            </li>
            <li>
              <span className="text-zinc-800">Resource limits</span> &mdash;
              CPU and RAM caps so no single container can starve the host
            </li>
          </ul>
        </div>

        <h2 className="mt-10 mb-2">Running Services</h2>
        <div className="space-y-4">
          <p>
            The monitoring stack is the foundation: Prometheus scraping metrics,
            Grafana visualizing them, and Node Exporter + Glances feeding system
            data. Container-level visibility uses a Podman exporter that talks
            directly to the container runtime API, sidestepping cgroup namespace
            issues entirely.
          </p>
          <a
            href="https://snapshots.raintank.io/dashboard/snapshot/ypXUNfZ4LTFvTOpMacsQn3usYegAjDis?from=2026-08-30T02:04:09.104Z&to=2026-08-30T03:04:09.104Z&timezone=browser"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 p-4 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-800 transition-colors duration-150 group"
          >
            <p className="text-zinc-800 font-medium text-sm group-hover:text-zinc-100 transition-colors duration-150">
              Grafana Dashboard Snapshot
            </p>
            <p className="text-zinc-400 text-xs mt-1 group-hover:text-zinc-500 transition-colors duration-150">
              System overview &mdash; CPU, memory, disk, temperature, container metrics
            </p>
          </a>
          <p>
            Nginx Proxy Manager handles SSL termination and local DNS, giving
            every service a clean <code className="text-zinc-800">.home</code> URL
            with automatic Let&apos;s Encrypt certificates. Pi-hole runs
            network-wide ad blocking and DNS.
          </p>
        </div>

        <h2 className="mt-10 mb-2">What&apos;s Next</h2>
        <div className="space-y-4">
          <p>
            A Prometheus Pushgateway is planned for metrics aggregation &mdash;
            letting edge devices push metrics to the Halo, which Prometheus then
            scrapes. Beyond that, the Pi Zero gets deployed as an edge-tier node
            for MQTT and DNS, and an old Android phone becomes a dedicated
            dashboard/camera.
          </p>
        </div>
      </div>
    </article>
  );
}
