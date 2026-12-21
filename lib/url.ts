/** The public address of the site. Set NEXT_PUBLIC_SITE_URL once the domain is connected. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Search engines are kept out until the real domain is set, so a review copy never shows up in Google. */
export const isLaunched = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
