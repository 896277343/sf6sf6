import type { NextConfig } from "next";

const wordpressHostname = process.env.WORDPRESS_HOSTNAME;
const wordpressUrl = process.env.WORDPRESS_URL;
const parsedWordpressHostname = wordpressUrl ? new URL(wordpressUrl).hostname : undefined;
const imageHostnames = Array.from(
  new Set(
    [wordpressHostname, parsedWordpressHostname]
      .filter((hostname): hostname is string => Boolean(hostname))
      .reduce<string[]>((hostnames, hostname) => {
        const normalizedHostname = hostname.replace(/^https?:\/\//, "");
        if (normalizedHostname.startsWith("www.")) {
          hostnames.push(normalizedHostname, normalizedHostname.replace(/^www\./, ""));
        } else {
          hostnames.push(normalizedHostname, `www.${normalizedHostname}`);
        }
        return hostnames;
      }, [])
  )
);

const nextConfig: NextConfig = {
  distDir: process.env.KC_BUILD_DIR || ".next-local",
  output: "standalone",
  async headers() {
    return [
      {
        // Only ordinary, anonymous homepage documents are candidates for the
        // short Cloudflare edge-cache experiment. RSC and cookie-bearing
        // responses must keep their normal Next.js cache behavior.
        source: "/",
        missing: [
          { type: "header", key: "rsc" },
          { type: "header", key: "cookie" },
        ],
        headers: [
          { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=120" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: imageHostnames.map((hostname) => ({
      protocol: "https",
      hostname,
      port: "",
      pathname: "/**",
    })),
  },
  async redirects() {
    return [
      { source: "/solutions", destination: "/applications", permanent: true },
      { source: "/why-us", destination: "/factory-quality", permanent: true },
      { source: "/about", destination: "/factory-quality", permanent: true },
      { source: "/projects", destination: "/applications", permanent: true },
      { source: "/projects/:path*", destination: "/applications", permanent: true },
    ];
  },
};

export default nextConfig;
