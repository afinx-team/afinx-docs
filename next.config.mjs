import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Self-hosted deploy: emit a standalone server bundle (matches dashboard/bridge/kyc).
  // The `postbuild` script copies .next/static + public into .next/standalone.
  output: 'standalone',
};

export default withMDX(config);
