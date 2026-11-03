import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Handles scroll position, hash links (e.g. "/#contact" from the 404 page) and the page title
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = pathname === "/" ? "Ankit Gupta | Portfolio" : "404 · Page not found | Ankit Gupta";

    let timeoutId;

    if (!hash) {
      window.scrollTo(0, 0);
      // New page content changes layout, so recalculate GSAP scroll positions
      timeoutId = setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => clearTimeout(timeoutId);
    }

    // Lazy-loaded sections above the target keep growing the page, so wait until its
    // height settles before scrolling; refreshing GSAP mid-scroll would also cancel it
    let lastHeight = -1;
    let checks = 0;
    const scrollWhenSettled = () => {
      const height = document.documentElement.scrollHeight;
      const target = document.getElementById(hash.slice(1));
      if (target && (height === lastHeight || checks >= 20)) {
        ScrollTrigger.refresh();
        target.scrollIntoView({ behavior: "smooth" });
      } else if (checks++ < 20) {
        lastHeight = height;
        timeoutId = setTimeout(scrollWhenSettled, 250);
      }
    };
    timeoutId = setTimeout(scrollWhenSettled, 300);

    return () => clearTimeout(timeoutId);
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
