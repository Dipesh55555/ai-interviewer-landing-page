/**
 * Utility function to get the correct asset path with base path
 * @param {string} assetPath - The asset path relative to public folder (e.g., "assets/images/logo.svg")
 * @returns {string} - The full path including base path
 */
export const getAssetPath = (assetPath) => {
  // Get the base path from Vite's import.meta.env
  const base = import.meta.env.BASE_URL || "/";

  // Remove leading slash from assetPath if present
  const cleanAssetPath = assetPath.startsWith("/")
    ? assetPath.slice(1)
    : assetPath;

  // Combine base and asset path, ensuring no double slashes
  return `${base}${cleanAssetPath}`.replace(/\/+/g, "/");
};
