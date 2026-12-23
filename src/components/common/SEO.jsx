
import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  path = "",
  image = "/social-preview.png",
}) {
  const siteName = "God's Family";
  const siteTagline = "The Universal Family";
  const siteUrl = "https://www.godsfamily.in";

  const defaultDescription =
    "God's Family | The Universal Family. Sharing God's love, care, compassion and salvation with people and families around the world through prayer, Gospel outreach and compassionate service.";

  const pageTitle = title
    ? `${title} | ${siteTagline}`
    : `${siteName} | ${siteTagline}`;

  const pageDescription = description || defaultDescription;

  const normalizedPath = path
    ? `/${path.replace(/^\/+|\/+$/g, "")}`
    : "";

  const canonicalUrl = `${siteUrl}${normalizedPath}`;

  const imageUrl = image.startsWith("http")
    ? image
    : `${siteUrl}${image.startsWith("/") ? image : `/${image}`}`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content={siteName} />
      <meta name="theme-color" content="#6e1f61" />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />

      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:secure_url" content={imageUrl} />
      <meta property="og:image:alt" content={pageTitle} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta property="og:locale" content="en_IN" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
