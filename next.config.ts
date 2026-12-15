import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Ensure the SQLite DB file is bundled with the server output for serverless runtimes
  outputFileTracingIncludes: {
    "*": ["./prisma/data/app.db", "./prisma/dev.db"],
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/#projetos", permanent: true },
      { source: "/resume", destination: "/curriculo", permanent: true },
      { source: "/contact", destination: "/#contato", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/media/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] }];
  },
};

export default nextConfig;
