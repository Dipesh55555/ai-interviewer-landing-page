import { forwardRef } from "react";

import "./TryNowSectionBottom.css";

const TryNowSectionBottom = forwardRef((props, ref) => {
  return (
    <div className="cta-wrapper">
      <section
        ref={ref}
        className="cta-section animate-on-scroll animate-stagger-children"
        data-section-id="cta"
      >
        <div className="cta-content">
          <h2 className="cta-heading">Replay the walkthrough</h2>
          <p className="cta-subtitle">
            Revisit the coding interview, from the opening question to the final report.
          </p>

          <div className="try-now-btn-container">
            <a
              href="#top"
              className="btn-base join-waitlist-btn gradient-border"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </section>
    </div>
  );
});

export { TryNowSectionBottom };
