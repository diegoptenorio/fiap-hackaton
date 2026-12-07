import type { NextConfig } from 'next';

const config: NextConfig = {
  // Os pacotes do monorepo são TypeScript puro (sem build): o Next transpila na hora.
  transpilePackages: ['@rumo/domain', '@rumo/application', '@rumo/infra', '@rumo/tokens', '@rumo/apresentacao'],
};

export default config;
