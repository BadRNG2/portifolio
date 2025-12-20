import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Ensure the SQLite DB file is bundled with the server output for serverless runtimes
  outputFileTracingIncludes: {
    "*": [
      "./prisma/data/app.db",
      "./prisma/dev.db",
    ],
  },
};

export default nextConfig;
