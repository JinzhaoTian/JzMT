import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    experimental: {
        // Workaround for Turbopack childProcesses PostCSS worker exit on Node 24.x
        turbopackPluginRuntimeStrategy: 'forceWorkerThreads'
    }
};

export default nextConfig;
