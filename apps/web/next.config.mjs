import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const publicDir = new URL("./public/", import.meta.url);
const index = new URL("index.json", publicDir);
const chunks = new URL("svgs/", publicDir);
let catalogueVersion = "";
if (existsSync(index) && existsSync(chunks)) {
  const hash = createHash("sha256").update(readFileSync(index));
  for (const name of readdirSync(chunks).filter((name) => name.endsWith(".json")).sort()) {
    hash.update(name).update(readFileSync(new URL(name, chunks)));
  }
  catalogueVersion = hash.digest("hex").slice(0, 24);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_CATALOGUE_VERSION: catalogueVersion },
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
};

export default nextConfig;
