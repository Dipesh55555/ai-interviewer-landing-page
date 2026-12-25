import "./LeftTabs.css";

const LeftTabs = () => {
  return (
    <div className="left-section">
      <div className="tab-1-container">
        <h1 className="tab-1-heading">Human-Like Interviews, Powered by AI</h1>
        <p className="tab-1-description">
          Candidates can ask clarifying questions, discuss their approach and
          get timely hints, just like in a real conversation.
        </p>
      </div>

      <div className="tab-2-container">
        <h1 className="tab-2-heading">Built-In Integrity Checks</h1>
        <p className="tab-2-description">
          Our proctoring capabilities keep interviews fair with real-time
          detection and flagging of suspicious behavior.
        </p>
      </div>

      <div className="tab-3-container">
        <h1 className="tab-3-heading">Adaptive Follow-ups</h1>
        <p className="tab-3-description">
          Gain deeper insight into the candidate's thought process with tailored
          follow-up questions based on their performance.
        </p>
      </div>
    </div>
  );
};

export { LeftTabs };
