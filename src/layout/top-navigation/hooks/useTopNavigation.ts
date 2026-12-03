import { useEffect, useRef, useState } from "react";

/** Hides the bar when scrolling down, tracks which section is in view. */
export default () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last.current && y > 120);
      setScrolled(y > 40);
      last.current = y;

      let current = "";
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((section) => {
        if (y >= section.offsetTop - window.innerHeight * 0.4) current = section.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return { hidden: hidden && !menu, scrolled, active, menu, setMenu };
};
