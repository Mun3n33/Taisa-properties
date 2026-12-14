import type { NextConfig } from "next";

// A VS Code dev tunnel rewrites the browser's Origin to localhost:3000 but reports its own address as
// the host, so Next.js rejects every Server Action (sign-in, save, delete). Trust that one origin,
// in `npm run dev` only. shortcut: port 3000 only, change it here if the dev server moves.
const devOnly: NextConfig =
  process.env.NODE_ENV === "development"
    ? { experimental: { serverActions: { allowedOrigins: ["localhost:3000"] } } }
    : {};

const nextConfig: NextConfig = {
  ...devOnly,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;