import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, notFoundSeo, pages, structuredData } from "@/data/seo";

const setAttr = (selector: string, attr: string, value: string) =>
  document.querySelector(selector)?.setAttribute(attr, value);

/** Keeps the title, description and other search tags in step with the current route (text in src/data/seo.ts). */
const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages.find((p) => p.path === path);
    const { title, description } = page ?? notFoundSeo;

    document.title = title;
    setAttr('meta[name="description"]', "content", description);
    for (const prefix of ['property="og', 'name="twitter']) {
      setAttr(`meta[${prefix}:title"]`, "content", title);
      setAttr(`meta[${prefix}:description"]`, "content", description);
    }
    setAttr('meta[name="robots"]', "content", page ? "index, follow" : "noindex");
    if (!page) return;
    setAttr('link[rel="canonical"]', "href", SITE_URL + path);
    setAttr('meta[property="og:url"]', "content", SITE_URL + path);
    const ld = document.getElementById("structured-data");
    if (ld) ld.textContent = JSON.stringify(structuredData(page));
  }, [pathname]);

  return null;
};

export default PageMeta;
