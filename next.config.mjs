// Keep dev and production artifacts isolated so concurrent processes cannot overwrite routes.
const nextConfig = { distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next" };
export default nextConfig;
