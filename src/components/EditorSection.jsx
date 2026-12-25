import { useEffect, useRef } from "react";
import { getAssetPath } from "../utils/assets";

function EditorSection() {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !glowRef.current) return;

      const section = sectionRef.current;
      const glow = glowRef.current;

      // Get section position relative to viewport
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;

      // Calculate distance from viewport center (0 = at center, positive = below center, negative = above center)
      const distanceFromCenter = sectionCenter - viewportCenter;

      // Calculate how much of the section is visible in the viewport
      const sectionVisible = Math.min(rect.height, viewportHeight);
      const maxDistance = sectionVisible / 2;

      // Normalize the distance to a value between -1 and 1
      const normalizedDistance = Math.max(
        -1,
        Math.min(1, distanceFromCenter / maxDistance)
      );

      // Calculate the spread value based on position
      // At center (normalizedDistance = 0): spread = 150px
      // At edges (normalizedDistance = ±1): spread = 100px
      const baseSpread = 100;
      const maxSpread = 150;
      const spreadRange = maxSpread - baseSpread;

      // Use a smooth curve for the transition
      const intensity = Math.cos((normalizedDistance * Math.PI) / 2);
      const currentSpread = baseSpread + spreadRange * intensity;

      // Calculate positioning values based on position
      // At center (normalizedDistance = 0): use center values
      // At edges (normalizedDistance = ±1): use edge values
      const leftEdge = 260;
      const leftCenter = 40;
      const rightEdge = 260;
      const rightCenter = 40;
      const topEdge = 180;
      const topCenter = 110;
      const bottomEdge = 170;
      const bottomCenter = 200;

      const currentLeft = leftEdge + (leftCenter - leftEdge) * intensity;
      const currentRight = rightEdge + (rightCenter - rightEdge) * intensity;
      const currentTop = topEdge + (topCenter - topEdge) * intensity;
      const currentBottom =
        bottomEdge + (bottomCenter - bottomEdge) * intensity;

      // Apply the box-shadow and positioning with the calculated values
      glow.style.boxShadow = `0 0 100px ${currentSpread}px #012727`;
      glow.style.left = `${currentLeft}px`;
      glow.style.right = `${currentRight}px`;
      glow.style.top = `${currentTop}px`;
      glow.style.bottom = `${currentBottom}px`;
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Call once on mount to set initial state
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="editor-section" ref={sectionRef}>
      <div className="editor-bg-glow" ref={glowRef} />
      <img
        src={getAssetPath("assets/images/editor-first.png")}
        alt="AI Interviewer Code Editor Interface"
        className="editor-showcase-image"
        loading="eager"
      />
    </section>
  );
}

export default EditorSection;
