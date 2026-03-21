const fallbackBaseUrl = "https://mayank-digital-labs.vercel.app";

export function getBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || fallbackBaseUrl;
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

export function absoluteUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getBaseUrl()}${normalized}`;
}

export function metaTitleWithBrand(title: string) {
  return `${title} | mayankdigitallab`;
}

export function openGraphForPath(path: string, title: string, description: string) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    url,
    siteName: "mayankdigitallab",
    type: "website" as const,
    images: [
      {
        url: absoluteUrl("/hero-portal.svg"),
        width: 1200,
        height: 630,
        alt: "mayankdigitallab digital marketing services",
      },
    ],
  };
}

export const defaultRobots = {
  index: true,
  follow: true,
};
