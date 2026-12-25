import { forwardRef, useRef, useEffect } from "react";
import { useFeatureTabTimer } from "../hooks";
import { FEATURE_TABS } from "../utils/constants";

const FeaturesSection = forwardRef((props, ref) => {
  const { activeTab, isTimerRunning, startTimer, handleTabClick } =
    useFeatureTabTimer(FEATURE_TABS);

  // Refs for video elements
  const videoRefs = useRef([]);

  // Effect to handle video play/pause when tab changes
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === activeTab) {
          // Play the active video and restart from beginning
          video.currentTime = 0;
          video.play().catch(console.error);
        } else {
          // Pause and reset inactive videos
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [activeTab]);

  // Set the timer callback ref so the scroll animation hook can call it
  if (props.featuresTimerStartRef) {
    props.featuresTimerStartRef.current = startTimer;
  }

  return (
    <section
      ref={ref}
      id="features"
      className="features-section animate-on-scroll animate-stagger-children"
      data-section-id="features"
    >
      <h2 className="features-heading">
        Introducing&nbsp;&nbsp;<span className="highlight">AI Interviewer</span>
      </h2>

      <div className="feature-tags">
        {FEATURE_TABS.map((tab, index) => (
          <button
            key={index}
            className={`feature-tag ${activeTab === index ? "active" : ""}`}
            onClick={() => handleTabClick(index)}
          >
            {tab.label}
            {activeTab === index && (
              <div
                className={`tab-progress-bar ${
                  isTimerRunning ? "running" : "paused"
                }`}
                style={{
                  animationDuration: `${FEATURE_TABS[activeTab].timerInterval}ms`,
                }}
                key={`progress-${activeTab}`}
              />
            )}
          </button>
        ))}
      </div>

      <p className="features-subtitle">{FEATURE_TABS[activeTab].content}</p>

      <div className="editor-2-container">
        <div className="editor-2-bg-glow" />
        {FEATURE_TABS.map((tab, index) => (
          <video
            key={index}
            ref={(el) => (videoRefs.current[index] = el)}
            src={tab.image}
            className={`demo-editor-video animate-scale ${
              activeTab === index ? "active" : "hidden"
            }`}
            muted
            loop
            playsInline
            preload="auto"
          />
        ))}
      </div>
    </section>
  );
});

FeaturesSection.displayName = "FeaturesSection";

export default FeaturesSection;
