import { useEffect, useRef } from "react";
import "../styles/LandingPage.css";
import { TabsAnimation } from "./tabs-animation";

import { useScrollAnimations } from "../hooks";
import FAQSection from "./FAQSection";
import { TryNowSectionBottom } from "./try-now-section-bottom";
import FeaturesSection from "./FeaturesSection";
import EditorSection from "./EditorSection";

const LandingPage = () => {
  // Refs for scroll tracking and animations
  const faqListRef = useRef(null);
  const featuresRef = useRef(null);
  const ctaRef = useRef(null);
  const faqRef = useRef(null);

  // Ref to store features timer callback
  const featuresTimerStartRef = useRef(null);

  useScrollAnimations([featuresRef, ctaRef, faqRef], featuresTimerStartRef);

  useEffect(() => {
    if (window.location.hash !== "#faq") return;

    let frame;
    const scrollToFaq = () => {
      frame = requestAnimationFrame(() => {
        if (window.location.hash === "#faq") {
          faqRef.current?.scrollIntoView();
        }
      });
    };

    // Let the pinned walkthrough and page assets settle before resolving the anchor.
    if (document.readyState === "complete") {
      scrollToFaq();
    } else {
      window.addEventListener("load", scrollToFaq, { once: true });
    }

    return () => {
      window.removeEventListener("load", scrollToFaq);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="landing-page" id="top">
      {/* Header and Hero Wrapper with Background */}
      <div className="header-hero-wrapper">
        <div className="stars-background" />
        <div className="gradient-overlay-1" />
        <div className="gradient-overlay-2" />
        <header className="header-container">
          <div className="header-left">
            <h1 className="header-left-title highlight">AI Interviewer</h1>
          </div>
          <nav className="header-right">
            <a className="login-btn" href="#faq">
              FAQ
            </a>
          </nav>
        </header>

        {/* Hero Section */}
        <div className="hero-container">
          <section className="hero-section">
            <h1 className="main-heading">
              Coding interviews on <span className="highlight">autopilot</span>
            </h1>
            <p className="hero-subtitle">
              Explore an AI-led coding interview, from the opening question to
              the final report.
            </p>

            <div className="try-now-btn-container">
              <a
                href="#features"
                className="btn-base join-waitlist-btn gradient-border"
              >
                Explore the demo ✨
              </a>
            </div>
          </section>
        </div>

        <EditorSection />
        <TabsAnimation />
      </div>

      {/* Features Section */}
      <FeaturesSection
        ref={featuresRef}
        featuresTimerStartRef={featuresTimerStartRef}
      />

      <div className="cta-section-container">
        {/* Call to Action Section */}
        <TryNowSectionBottom ref={ctaRef} />
      </div>

      {/* FAQ Section */}
      <FAQSection ref={faqRef} faqListRef={faqListRef} />
    </div>
  );
};

export default LandingPage;
