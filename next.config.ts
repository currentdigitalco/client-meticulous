import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Overlapping post folded into the stronger one (2026-12-29).
  async redirects() {
    return [{ source: "/blog/why-fall-cleanup-matters-vermont", destination: "/blog/when-to-schedule-fall-cleanup-vermont", permanent: true }];
  },
};

export default nextConfig;
