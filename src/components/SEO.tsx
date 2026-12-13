import { useEffect } from "react";
import { siteConfig } from "../siteConfig";

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
}

export default function SEO({ title, description = siteConfig.description, path = "" }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`;
    setMeta("description", description);
    setMeta("og:title", `${title} | ${siteConfig.name}`, true);
    setMeta("og:description", description, true);
    setMeta("og:url", `${siteConfig.domain}${path}`, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:title", `${title} | ${siteConfig.name}`);
    setMeta("twitter:description", description);
    setCanonical(`${siteConfig.domain}${path}`);
  }, [title, description, path]);

  return null;
}

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    if (property) element.setAttribute("property", name);
    else element.name = name;
    document.head.appendChild(element);
  }
  element.content = content;
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
}

