import { useEffect } from "react";

/**
 * Custom hook for handling progressive scroll animations with IntersectionObserver
 * @param {Array} sectionRefs - Array of refs for sections to observe
 * @param {React.RefObject} onFeaturesVisibleRef - Ref containing callback when features section becomes visible
 */
export const useScrollAnimations = (sectionRefs, onFeaturesVisibleRef) => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1, // Trigger when 10% of element is visible
      rootMargin: "-50px 0px", // Start animation slightly before element is fully in view
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (
          entry.isIntersecting &&
          !entry.target.classList.contains("animate-visible")
        ) {
          entry.target.classList.add("animate-visible");

          // Special handling for features section to animate the image and start timer
          const sectionId = entry.target.dataset.sectionId;
          if (sectionId === "features") {
            const image = entry.target.querySelector(".demo-editor-video");
            if (image) {
              setTimeout(() => {
                image.classList.add("animate-visible");
              }, 600); // Delay image animation after other elements
            }

            // Trigger the features visible callback to start the timer
            if (onFeaturesVisibleRef?.current) {
              onFeaturesVisibleRef.current();
            }
          }

          // Stop observing this element since we only want animation to happen once
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all sections that need animation
    sectionRefs.forEach((section) => {
      if (section?.current) {
        observer.observe(section.current);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionRefs, onFeaturesVisibleRef]);
};
