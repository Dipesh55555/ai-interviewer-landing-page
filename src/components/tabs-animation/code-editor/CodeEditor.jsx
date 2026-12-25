import { useRef, useEffect } from "react";

import { IntegrityOverlay } from "../integrity-overlay";
import { getAssetPath } from "../../../utils/assets";

import {
  CHAT_MESSAGES,
  TEST_CASES,
  CODE_CONTENT_LINES,
  CODE_CONTENT_LINES_2,
  VIEWPORT_THRESHOLD_FOR_CODE_LINE,
  SCROLL_OFFSET_FOR_CODE_LINE,
} from "../constants";

const CodeEditor = () => {
  const codeContentRef = useRef(null);
  const codeAreaRef = useRef(null);

  useEffect(() => {
    if (!codeContentRef.current || !codeAreaRef.current) return;

    const codeArea = codeAreaRef.current;
    const codeContent = codeContentRef.current;

    // Get all existing code-line elements from the JSX
    const lineElements = codeContent.querySelectorAll(".code-line");

    // Initialize styles for animation
    lineElements.forEach((lineElement, index) => {
      lineElement.style.transitionDelay = `${index * 20}ms`;
    });

    // Single IntersectionObserver for all lines
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: `0px 0px -${SCROLL_OFFSET_FOR_CODE_LINE}px 0px`,
        threshold: VIEWPORT_THRESHOLD_FOR_CODE_LINE,
      }
    );

    // Observe all line elements
    lineElements.forEach((line) => observer.observe(line));

    // Observer for the entire editor to reveal all at once when fully visible
    const editorObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && entries[0].intersectionRatio > 0.9) {
          lineElements.forEach((line) => (line.style.opacity = "1"));
          editorObserver.disconnect();
        }
      },
      {
        threshold: 0.9,
        rootMargin: `0px 0px -${SCROLL_OFFSET_FOR_CODE_LINE * 2}px 0px`,
      }
    );

    editorObserver.observe(codeArea);

    // Clean up
    return () => {
      observer.disconnect();
      editorObserver.disconnect();
    };
  }, []);

  return (
    <div
      className="code-editor-container"
      aria-hidden="true"
      tabIndex={-1}
      role="presentation"
    >
      <div className="top-header">
        <div className="header-left-section">
          <div className="time-badge">
            <img
              src={getAssetPath("assets/images/timer-icon.svg")}
              alt="timer-icon"
            />
            <span>29 minutes</span>
          </div>
        </div>
        <div className="header-right-section">
          <button
            className="end-demo-btn"
            aria-hidden="true"
            tabIndex={-1}
            disabled
          >
            End Demo
          </button>
        </div>
      </div>

      <div className="main-content">
        {/* Chat Panel */}
        <div className="chat-panel">
          <div className="chat-header">
            <img
              src={getAssetPath("assets/images/ai-interviewer-mascot.svg")}
              alt="ai-interviewer-mascot"
              width={40}
              height={40}
              className="ai-interviewer-mascot"
            />
            <h3 className="chat-title">AI Interviewer</h3>
          </div>

          <div className="chat-content">
            {/* Chat Messages */}
            <div className="chat-messages">
              {CHAT_MESSAGES.map((msg, index) => (
                <div
                  key={index}
                  data-tab={msg.tab}
                  className={`message-group ${msg.type} ${
                    !msg.display ? "hide" : ""
                  }`}
                >
                  {msg.type === "bot" && (
                    <div className="avatar">
                      <img
                        src={getAssetPath(
                          "assets/images/ai-interviewer-mascot.svg"
                        )}
                        alt="ai-interviewer-mascot"
                        width={30}
                        height={30}
                        className="ai-interviewer-mascot-message"
                      />
                    </div>
                  )}
                  <div className="message-content">
                    {msg.type === "bot" || msg.type === "problem-statement" ? (
                      msg.messages.map((text, msgIndex) => (
                        <div
                          key={msgIndex}
                          className={`message-bubble bot-message ${
                            msg.type === "problem-statement"
                              ? "problem-statement-message"
                              : ""
                          }`}
                        >
                          {typeof text === "object" && text.html ? (
                            <div
                              dangerouslySetInnerHTML={{
                                __html: text.html,
                              }}
                            />
                          ) : (
                            text
                          )}
                        </div>
                      ))
                    ) : msg.type === "integrity-warning" ? (
                      <div className="message-bubble integrity-warning-message">
                        {msg.message}
                      </div>
                    ) : (
                      <div className="message-bubble user-message">
                        {msg.message}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="chat-input-container">
            <div className="chat-input">
              <input
                type="text"
                placeholder="Type your response here"
                disabled
                aria-hidden="true"
                tabIndex={-1}
              />
            </div>
          </div>
        </div>

        {/* Code Editor Panel */}
        <div className="editor-panel">
          <div className="editor-header">
            <div className="editor-left">
              <div className="language-section">
                <span className="language-label">Language</span>
                <div className="language-dropdown">
                  <span>Python</span>
                  <img
                    src={getAssetPath("assets/images/chevron-icon.svg")}
                    alt="chevron-icon"
                  />
                </div>
              </div>
              <button
                className="environment-details"
                aria-hidden="true"
                tabIndex={-1}
                disabled
              >
                Environment details
              </button>
            </div>
            <div className="editor-right">
              <div className="status-indicator">
                <div className="status-dot"></div>
                <span>Auto complete : ON</span>
              </div>
              <img
                src={getAssetPath("assets/images/history-icon.svg")}
                alt="history-icon"
                className="history-icon"
              />
            </div>
          </div>

          <div className="editor-content">
            <div className="line-numbers">
              {Array.from({ length: 30 }, (_, i) => (
                <div key={i + 1} className="line-number">
                  {i + 1}
                </div>
              ))}
            </div>

            <div className="code-area" ref={codeAreaRef}>
              <pre className="code-content" ref={codeContentRef}>
                {CODE_CONTENT_LINES.map((line, index) => {
                  if (line === "") {
                    return <br key={index} />;
                  } else {
                    return (
                      <div key={index} className="code-line">
                        <span dangerouslySetInnerHTML={{ __html: line }} />
                      </div>
                    );
                  }
                })}
              </pre>
              <br />
              <pre className="code-content">
                {CODE_CONTENT_LINES_2.map((line, index) => (
                  <div key={index} className="code-line-follow-up">
                    <span dangerouslySetInnerHTML={{ __html: line }} />
                  </div>
                ))}
              </pre>
            </div>
          </div>

          {/* Test Results Panel */}
          <div className="test-results-panel">
            <div className="test-results-header">
              <div className="test-results-left">
                <button
                  className="collapse-btn"
                  aria-hidden="true"
                  tabIndex={-1}
                  disabled
                >
                  <img
                    src={getAssetPath("assets/images/chevron-icon.svg")}
                    alt="chevron-icon"
                    className="collapse-icon"
                  />
                </button>
                <h3>Test Results</h3>
              </div>
              <div className="test-results-right">
                <button
                  className="run-btn"
                  aria-hidden="true"
                  tabIndex={-1}
                  disabled
                >
                  <img
                    src={getAssetPath("assets/images/run-code.svg")}
                    alt="run-code"
                  />
                  <span>Run Code</span>
                </button>
              </div>
            </div>

            <div className="test-results-container">
              <div className="test-tabs">
                <div className="tab active" aria-hidden="true" tabIndex={-1}>
                  All Cases
                </div>
                <div className="tab" aria-hidden="true" tabIndex={-1}>
                  Custom
                </div>
              </div>

              <div className="test-content">
                <div className="test-progress">
                  <h4>4/4 test cases passed</h4>
                </div>

                <div className="test-cases-container">
                  <div className="test-cases-list">
                    {TEST_CASES.map((testCase, index) => (
                      <button
                        key={index}
                        className={`test-case-tab ${testCase.status} ${
                          testCase.selected ? "active" : ""
                        }`}
                        aria-hidden="true"
                        tabIndex={-1}
                        disabled
                      >
                        <img
                          src={getAssetPath(
                            `assets/images/${
                              testCase.status === "pass"
                                ? "right-tick.svg"
                                : "cross-tick.svg"
                            }`
                          )}
                          alt="tick-icon"
                        />
                        {testCase.name}
                      </button>
                    ))}
                  </div>

                  <div className="test-case-details">
                    <div className="test-input">
                      <h5>Input (stdin)</h5>
                      <div className="test-data">
                        <div className="line">
                          <span className="line-num">1</span>
                          <span>3 2 1 5 6 4</span>
                        </div>
                        <div className="line">
                          <span className="line-num">2</span>
                          <span>2</span>
                        </div>
                      </div>
                    </div>

                    <div className="test-output">
                      <h5>Output (stdin)</h5>
                      <div className="test-data">
                        <div className="line">
                          <span className="line-num">1</span>
                          <span>5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <IntegrityOverlay />
    </div>
  );
};

export { CodeEditor };
