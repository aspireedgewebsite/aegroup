import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Updates the title, description, canonical and structured data when the visitor moves between pages.
 * The first page already has them in its HTML, so the SEO data is only downloaded on the first navigation.
 */
const PageMeta = () => {
  const { pathname } = useLocation();
  const shown = useRef<string | null>(null);

  useEffect(() => {
    const prerendered = shown.current === null && document.head.querySelector("[data-seo]");
    if (prerendered || shown.current === pathname) {
      shown.current = pathname;
      return;
    }
    shown.current = pathname;
    let cancelled = false;
    import("@/data/seo").then(({ getPage, renderHead }) => {
      if (cancelled) return;
      const page = getPage(pathname);
      document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
      document.head.insertAdjacentHTML("beforeend", renderHead(page));
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
};

export default PageMeta;
