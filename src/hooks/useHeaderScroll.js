import { useEffect, useRef } from "react";

/**
 * Custom hook for handling header scroll behavior and visibility
 * @param {React.RefObject} headerRef - Reference to the header element
 */
export const useHeaderScroll = (headerRef) => {
  const lastScrollY = useRef(0);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollDiff = Math.abs(scrollY - lastScrollY.current);

      // Skip minimal scroll movements but always update lastScrollY
      if (scrollDiff < 5) {
        lastScrollY.current = scrollY;
        return;
      }

      const isScrollingUp = scrollY < lastScrollY.current;

      if (scrollY < 150) {
        // when scrolling up, we don't want jittering between fixed and normal header
        if (!isScrollingUp)
          header.classList.remove("header-fixed", "header-show");

        header.classList.remove("header-blur");
      } else {
        // Past threshold - enable fixed header
        header.classList.add("header-fixed", "header-blur");

        // Show/hide based on scroll direction
        if (isScrollingUp) {
          header.classList.add("header-show");
        } else {
          header.classList.remove("header-show");
        }
      }

      lastScrollY.current = scrollY;
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headerRef]);
};
