/**
 * Works out where the site will live on GitHub Pages.
 *
 *   REPOSITORY_NAME   repo name, e.g. "portfolio" or "username.github.io"
 *   REPOSITORY_OWNER  GitHub user or organisation (Actions provides GITHUB_REPOSITORY_OWNER)
 *   CUSTOM_DOMAIN     e.g. "example.com". Served from the root, so no base path.
 *
 * With nothing set (local development) the site is served from the root.
 *
 * @returns {{ basePath: string, siteUrl: string }}
 */
export function getPagesUrl(env = process.env) {
  const clean = (/** @type {string | undefined} */ value) =>
    (value ?? "").trim().replace(/^\/+|\/+$/g, "");

  const domain = clean(env.CUSTOM_DOMAIN?.replace(/^https?:\/\//, ""));
  if (domain) return { basePath: "", siteUrl: `https://${domain}` };

  const repo = clean(env.REPOSITORY_NAME);
  const owner = clean(env.REPOSITORY_OWNER || env.GITHUB_REPOSITORY_OWNER).toLowerCase();

  // Only "<owner>.github.io" is served from the root. Without a known owner,
  // assume any "*.github.io" repository is the user's own site.
  const isUserSite = owner
    ? repo.toLowerCase() === `${owner}.github.io`
    : repo.toLowerCase().endsWith(".github.io");

  const basePath = repo && !isUserSite ? `/${repo}` : "";
  const host = owner ? `${owner}.github.io` : isUserSite ? repo.toLowerCase() : "";

  return { basePath, siteUrl: host ? `https://${host}${basePath}` : `http://localhost:3000${basePath}` };
}
