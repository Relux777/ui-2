const DEFAULT_SITE_URL = "https://ui-2-gamma.vercel.app";
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;

const siteUrl = new URL(configuredSiteUrl);

if (
  !["http:", "https:"].includes(siteUrl.protocol) ||
  siteUrl.pathname !== "/" ||
  siteUrl.search ||
  siteUrl.hash
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query, or hash.",
  );
}

export const SITE_NAME = "RenDit UI";
export const SITE_URL = siteUrl;
export const SITE_DESCRIPTION =
  "Система дизайн-токенов, React-компоненты и собственный CSS-движок для создания адаптивных интерфейсов.";
