import { useLenis } from "@studio-freight/react-lenis";
import type { MouseEvent } from "react";

/** Smooth-scrolls in-page `#anchor` links through Lenis. */
const useAnchorScroll = () => {
  const lenis = useLenis();

  return (event: MouseEvent<HTMLAnchorElement>, after?: () => void) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    event.preventDefault();
    after?.();
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.6 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };
};

export default useAnchorScroll;
