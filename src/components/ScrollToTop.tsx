import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Opens every page at the top, or at the linked section when the address has a #hash. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    // "key" changes on every press, so a link to the page that is already open goes back to its top
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
