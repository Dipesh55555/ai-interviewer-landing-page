import { getAssetPath } from "../../../utils/assets";

import "./ReportsTab.css";

const ReportsTab = () => {
  return (
    <div className="reports-tab-container">
      <div className="reports-section">
        <img
          src={getAssetPath("assets/images/performance-report.svg")}
          alt="Performance Report"
          className="performance-report-image"
        />
        <img
          src={getAssetPath("assets/images/session-replay.svg")}
          alt="Session Replay"
          className="session-replay-image"
        />
      </div>
      <div className="right-section-container">
        <div className="right-section">
          <div className="summary-tab-container">
            <h1 className="summary-tab-heading">Smart, Actionable Reports</h1>
            <p className="summary-tab-description">
              Clear reports that indicate performance, benchmark and integrity
              status helping you make a decision with confidence.
            </p>
          </div>
          <div className="session-tab-container">
            <h1 className="session-tab-heading">Full Session Replays</h1>
            <p className="session-tab-description">
              Dive deeper with a play-by-play view of the candidate's session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export { ReportsTab };
