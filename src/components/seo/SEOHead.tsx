import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
}

const CANONICAL_ORIGIN = "https://nexarya.in";

export default function SEOHead({
  title = "NEXARYA — BEYOND BUILD | Digital Products & Engineering",
  description = "Nexarya designs, engineers and evolves production-ready digital products, software platforms and intelligent systems for modern businesses.",
  canonicalPath,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }

    const rawPath =
      canonicalPath ??
      (typeof window !== "undefined" ? window.location.pathname : "/");
    const normalizedPath =
      rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
    const canonicalUrl = `${CANONICAL_ORIGIN}${normalizedPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", canonicalUrl);
    }

    const twitterUrl = document.querySelector('meta[property="twitter:url"]');
    if (twitterUrl) {
      twitterUrl.setAttribute("content", canonicalUrl);
    }
  }, [title, description, canonicalPath]);

  return null;
}
