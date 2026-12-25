import { getAssetPath } from "../../../utils/assets";

import "./BrowserTabs.css";

const BrowserTabs = () => {
  return (
    <div
      className="browser-tabs-container"
      aria-hidden="true"
      tabIndex={-1}
      role="presentation"
    >
      <div className="browser-tabs-left">
        <div className="browser-icons" aria-hidden="true" tabIndex={-1}>
          <div className="browser-close-icon" />
          <div className="browser-minimize-icon" />
          <div className="browser-maximize-icon" />
        </div>
        <div className="browser-tabs" aria-hidden="true" tabIndex={-1}>
          <div
            className="browser-tab-item ai-interviewer-tab active"
            aria-hidden="true"
            tabIndex={-1}
          >
            <img
              src={getAssetPath("assets/images/ai-interviewer-mascot.svg")}
              width={20}
              height={20}
              alt=""
              aria-hidden="true"
              tabIndex={-1}
            />
            <span>AI Interview</span>
            <img
              src={getAssetPath("assets/images/cross-tick.svg")}
              alt=""
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
          <div
            className="browser-tab-item google-search-tab"
            aria-hidden="true"
            tabIndex={-1}
          >
            <img
              src={getAssetPath("assets/images/google-icon.svg")}
              alt=""
              aria-hidden="true"
              tabIndex={-1}
            />
            <span>Kth Largest...</span>
            <img
              src={getAssetPath("assets/images/cross-tick.svg")}
              alt=""
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
        </div>
      </div>
      <div className="browser-tabs-right" aria-hidden="true" tabIndex={-1}>
        H
      </div>
    </div>
  );
};

export { BrowserTabs };
