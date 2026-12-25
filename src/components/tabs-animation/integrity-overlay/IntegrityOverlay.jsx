import "./IntegrityOverlay.css";
import { getAssetPath } from "../../../utils/assets";

const IntegrityOverlay = () => {
  return (
    <div
      className="integrity-ui"
      aria-hidden="true"
      tabIndex={-1}
      role="presentation"
    >
      <div className="blocking-event-overlay">
        <div className="overlay-content">
          {/* Animated Eyes SVG */}
          <div className="animated-eyes">
            <img
              src={getAssetPath("assets/images/ai-interviewer-mascot.svg")}
              alt=""
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>

          <div className="content-wrapper">
            <div className="content-section">
              <p className="title">Avoid switching tabs</p>
              <p className="content">
                Switching tabs during the interview can be considered suspicious
                activity. Please refrain from doing so during the remainder of
                the interview.
              </p>

              <button
                className="cta-button"
                aria-hidden="true"
                tabIndex={-1}
                disabled
              >
                I understand
              </button>
            </div>

            {/* Reason Collection Screen */}
            <div className="reason-content-section">
              <p className="title">Can you tell me why you switched tabs?</p>
              <textarea
                className="reason-textarea"
                placeholder="Write your response here..."
                rows="4"
                value=""
                disabled
                aria-hidden="true"
                tabIndex={-1}
              />
              <button
                className="cta-button reason-cta-button"
                disabled
                aria-hidden="true"
                tabIndex={-1}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { IntegrityOverlay };
