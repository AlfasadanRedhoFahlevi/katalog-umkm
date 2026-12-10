const nextConfig = {
  // /health diarahkan ke /api/health
  async rewrites() {
    return [{ source: "/health", destination: "/api/health" }];
  },
};
export default nextConfig;
