import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const useScrollAnimationHook = () => {
  useEffect(() => {
    const viewportHeight = window.innerHeight;
    const scrollDistance = viewportHeight * 15;

    const viewportWidth = window.innerWidth;
    const isMobile = viewportWidth < 1024;

    if (isMobile) {
      return;
    }

    // Cache DOM elements once at the beginning
    let elements = {
      chatContent: document.querySelector(".chat-content"),
      testResultsContainer: document.querySelector(".test-results-container"),
      codeSection: document.querySelector(".code-section"),
      browserTabsContainer: document.querySelector(".browser-tabs-container"),
      codeEditorContainer: document.querySelector(".code-editor-container"),
      searchContainer: document.querySelector(".search-container"),
      blockingEventOverlay: document.querySelector(".blocking-event-overlay"),
      aiInterviewerTab: document.querySelector(".ai-interviewer-tab"),
      googleSearchTab: document.querySelector(".google-search-tab"),
      contentSection: document.querySelector(".content-section"),
      reasonContentSection: document.querySelector(".reason-content-section"),
      reasonTextarea: document.querySelector(".reason-textarea"),
      reasonCtaButton: document.querySelector(".reason-cta-button"),
      collapseIcon: document.querySelector(".collapse-icon"),
      performanceReportImage: document.querySelector(
        ".performance-report-image"
      ),
      sessionReplayImage: document.querySelector(".session-replay-image"),
      searchInput: document.querySelector(".search-input"),
      suggestionsDropdown: document.querySelector(".suggestions-dropdown"),
      gradient1: document.querySelector(".gradient-1"),
      gradient2: document.querySelector(".gradient-2"),
      codeLineFollowUp: document.querySelectorAll(".code-line-follow-up"),
      // Tab containers
      tab1Container: document.querySelector(".tab-1-container"),
      tab2Container: document.querySelector(".tab-2-container"),
      tab3Container: document.querySelector(".tab-3-container"),
      summaryTabContainer: document.querySelector(".summary-tab-container"),
      sessionTabContainer: document.querySelector(".session-tab-container"),
      // Message groups
      messageGroupTab1: document.querySelectorAll(
        '.message-group[data-tab="1"].hide'
      ),
      messageGroupTab2: document.querySelectorAll(
        '.message-group[data-tab="2"].hide'
      ),
      messageGroupTab3: document.querySelectorAll(
        '.message-group[data-tab="3"].hide'
      ),
    };

    const showTab0Messages = () => {
      const chatContent = document.querySelector(".chat-content");
      const tab0Messages = document.querySelectorAll(
        '.message-group[data-tab="0"].hide'
      );
      if (!chatContent || !tab0Messages?.length) return;

      // Use requestAnimationFrame for DOM updates
      requestAnimationFrame(() => {
        // show all hidden messages and set initial state
        tab0Messages.forEach((group) => {
          if (group.classList.contains("hide")) {
            group.classList.remove("hide");

            gsap.set(tab0Messages, {
              autoAlpha: 0,
              display: "none",
            });

            gsap.to(tab0Messages, {
              autoAlpha: 1,
              display: "flex",
              duration: 0.2,
              ease: "power2.out",
              stagger: {
                each: 0.3,
                onComplete: function () {
                  gsap.to(chatContent, {
                    scrollTo: {
                      y: "max",
                      autoKill: true,
                    },
                    duration: 0.3,
                    ease: "power2.out",
                  });
                },
              },
            });
          }
        });
      });
    };

    // hack to maximize fps as per the device
    // gsap.ticker.fps(-1);

    // Typing animation function
    const createTypingAnimation = (element, text, duration = 1) => {
      return {
        duration: duration,
        ease: "none",
        onUpdate: function () {
          const progress = this.progress();
          const currentLength = Math.floor(text.length * progress);
          element.value = text.substring(0, currentLength);

          // Optional: Add cursor effect
          if (progress < 1 && progress > 0) {
            element.value += "|";
          }
        },
        onReverseComplete: function () {
          element.value = "";
        },
      };
    };

    // Set initial states
    gsap.set(
      [
        elements.tab1Container,
        elements.tab2Container,
        elements.tab3Container,
        elements.summaryTabContainer,
        elements.sessionTabContainer,
      ],
      {
        autoAlpha: 0,
        y: 50,
      }
    );

    // Initialize gradients
    gsap.set(elements.gradient1, {
      "--gradient-1-before-top": "-24%",
      "--gradient-1-before-left": "55%",
      "--gradient-1-before-opacity": 0,
      "--gradient-1-before-blur": "175.76734924316406px",
      "--gradient-1-before-width": "125%",
      "--gradient-1-before-height": "85%",
      "--gradient-1-before-border-radius": "5408.226px",
      "--gradient-1-after-top": "43%",
      "--gradient-1-after-left": "50%",
      "--gradient-1-after-opacity": 0,
      "--gradient-1-after-blur": "270.4112854003906px",
      "--gradient-1-after-width": "145%",
      "--gradient-1-after-height": "100%",
      "--gradient-1-after-border-radius": "5408.226px",
    });

    gsap.set(elements.gradient2, {
      "--gradient-2-before-top": "23%",
      "--gradient-2-before-left": "50%",
      "--gradient-2-before-opacity": 0,
      "--gradient-2-before-blur": "270.4112854003906px",
      "--gradient-2-before-width": "60%",
      "--gradient-2-before-height": "41%",
      "--gradient-2-before-border-radius": "5408.226px",
      "--gradient-2-after-top": "15%",
      "--gradient-2-after-left": "50%",
      "--gradient-2-after-opacity": 0,
      "--gradient-2-after-blur": "108.16452026367188px",
      "--gradient-2-after-width": "40%",
      "--gradient-2-after-height": "27%",
      "--gradient-2-after-border-radius": "5408.226px",
    });

    gsap.set(
      [
        elements.messageGroupTab1,
        elements.messageGroupTab2,
        elements.messageGroupTab3,
      ],
      {
        autoAlpha: 0,
        display: "none",
      }
    );

    // Pre-trigger for tab-0 messages
    ScrollTrigger.create({
      trigger: ".code-editor-wrapper",
      start: "center 70%",
      onEnter: showTab0Messages,
      fastScrollEnd: true,
    });

    // Main timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".code-editor-wrapper",
        start: "center center",
        end: `+=${scrollDistance}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.5,
        markers: false, // Disable markers in production
        fastScrollEnd: true,
        preventOverlaps: true,
        anticipatePin: 1,
      },
    });

    // timeline starts here
    tl.to(elements.codeSection, {
      scale: 1.1,
      left: "90%",
      duration: 1,
      // force3D: true,
    })
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-opacity": 0.5,
          "--gradient-1-after-opacity": 0.6,
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-opacity": 0.6,
          "--gradient-2-after-opacity": 0.6,
          duration: 1,
        },
        "<"
      )
      .to(
        elements.tab1Container,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )

      .to(elements.messageGroupTab1, {
        autoAlpha: 1,
        display: "flex",
        duration: 0.3,
        ease: "power2.out",
        stagger: {
          each: 0.4,
          onComplete: function () {
            // Scroll for each message as it completes
            if (elements.chatContent) {
              gsap.to(elements.chatContent, {
                scrollTo: {
                  y: "max",
                  autoKill: true,
                },
                duration: 0.4,
                ease: "power2.out",
              });
            }
          },
        },
      })
      .to({}, { duration: 0.5 })

      .to(elements.tab1Container, {
        autoAlpha: 0,
        y: 50,
        duration: 0.5,
        // force3D: true,
      })
      .to(
        elements.codeSection,
        {
          scale: 1,
          left: "50%",
          duration: 1,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "33%",
          "--gradient-1-before-left": "45%",
          "--gradient-1-after-top": "100%",
          "--gradient-1-after-left": "53%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "73%",
          "--gradient-2-before-left": "50%",
          "--gradient-2-after-top": "75%",
          "--gradient-2-after-left": "50%",
          duration: 1,
        },
        "<"
      )
      .to(elements.codeSection, {
        top: "55%",
        duration: 0.5,
        // force3D: true,
      })
      .to(
        elements.browserTabsContainer,
        {
          autoAlpha: 1,
          duration: 0.5,
          top: "-3.125rem",
        },
        "<"
      )
      .to({}, { duration: 0.5 })

      .to(elements.codeEditorContainer, {
        autoAlpha: 0,
        left: "-100%",
        duration: 1,
        // force3D: true,
      })
      .to(
        elements.searchContainer,
        {
          autoAlpha: 1,
          left: "0%",
          duration: 1,
          // force3D: true,
        },
        "<"
      )
      .to(
        elements.aiInterviewerTab,
        {
          background: "transparent",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.googleSearchTab,
        {
          background: "var(--color-neutral-700)",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.searchInput,
        createTypingAnimation(
          elements.searchInput,
          "Kth largest element in an array",
          0.75
        )
      )
      .to(elements.suggestionsDropdown, {
        autoAlpha: 1,
        height: "8.375rem",
        duration: 0.2,
      })
      .to(
        elements.searchContainer,
        {
          autoAlpha: 0,
          left: "100%",
          duration: 1,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.codeEditorContainer,
        {
          autoAlpha: 1,
          left: "0%",
          duration: 1,
          // force3D: true,
        },
        "<"
      )
      .to(
        elements.blockingEventOverlay,
        {
          visibility: "visible",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.aiInterviewerTab,
        {
          background: "var(--color-neutral-700)",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.googleSearchTab,
        {
          background: "transparent",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.codeSection,
        {
          top: "50%",
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.browserTabsContainer,
        {
          top: "10%",
          duration: 0.5,
          // force3D: true,
        },
        "<"
      )
      .to(elements.contentSection, {
        autoAlpha: 0,
        duration: 0.5,
        top: "-100%",
        // force3D: true,
      })
      .to(
        elements.reasonContentSection,
        {
          autoAlpha: 1,
          duration: 0.5,
          top: "0%",
          // force3D: true,
        },
        "<"
      )
      .to({}, { duration: 0.5 })

      .to(elements.codeSection, {
        scale: 1.1,
        left: "90%",
        duration: 1,
        // force3D: true,
      })
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "-5%",
          "--gradient-1-before-left": "70%",
          "--gradient-1-after-top": "57%",
          "--gradient-1-after-left": "70%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "30%",
          "--gradient-2-before-left": "80%",
          "--gradient-2-after-top": "30%",
          "--gradient-2-after-left": "75%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.tab2Container,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.reasonTextarea,
        createTypingAnimation(
          elements.reasonTextarea,
          "Went to look for syntax",
          0.75
        )
      )
      .to(elements.reasonCtaButton, {
        backgroundColor: "var(--color-primary)",
        color: "var(--color-black)",
        duration: 0.5,
        ease: "power2.out",
      })
      .to(
        elements.blockingEventOverlay,
        {
          autoAlpha: 0,
          duration: 1,
        },
        "+=0.5"
      )

      .to(elements.messageGroupTab2, {
        autoAlpha: 1,
        display: "flex",
        duration: 0.3,
        ease: "power2.out",
        stagger: {
          each: 0.4,
          onComplete: function () {
            // Scroll for each message as it completes
            if (elements.chatContent) {
              gsap.to(elements.chatContent, {
                scrollTo: {
                  y: "max",
                  autoKill: true,
                },
                duration: 0.4,
                ease: "power2.out",
              });
            }
          },
        },
      })
      .to({}, { duration: 0.5 })

      .to(elements.tab2Container, {
        autoAlpha: 0,
        y: 50,
        duration: 0.5,
        // force3D: true,
      })
      .to(
        elements.codeSection,
        {
          scale: 1,
          left: "50%",
          duration: 1,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "40%",
          "--gradient-1-before-left": "55%",
          "--gradient-1-after-top": "105%",
          "--gradient-1-after-left": "55%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "80%",
          "--gradient-2-before-left": "50%",
          "--gradient-2-after-top": "83%",
          "--gradient-2-after-left": "50%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.codeLineFollowUp,
        {
          autoAlpha: 1,
          duration: 1,
          stagger: 0.1,
        },
        "<"
      )
      .to(elements.collapseIcon, {
        rotate: 180,
        duration: 0.2,
      })
      .to(
        elements.testResultsContainer,
        {
          height: "17.5rem",
          autoAlpha: 1,
          duration: 0.2,
        },
        "<"
      )
      .to({}, { duration: 0.5 })

      .to(elements.codeSection, {
        scale: 1.1,
        left: "90%",
        duration: 1,
        // force3D: true,
      })
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "35%",
          "--gradient-1-before-left": "70%",
          "--gradient-1-before-width": "143%",
          "--gradient-1-after-top": "100%",
          "--gradient-1-after-left": "68%",
          "--gradient-1-after-width": "168%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "75%",
          "--gradient-2-before-left": "82%",
          "--gradient-2-before-width": "70%",
          "--gradient-2-after-top": "78%",
          "--gradient-2-after-left": "85%",
          "--gradient-2-after-width": "46%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.tab3Container,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )
      .to({}, { duration: 0.5 })

      .to(elements.messageGroupTab3, {
        autoAlpha: 1,
        display: "flex",
        duration: 0.3,
        ease: "power2.out",
        stagger: {
          each: 0.4,
          onComplete: function () {
            // Scroll for each message as it completes
            if (elements.chatContent) {
              gsap.to(elements.chatContent, {
                scrollTo: {
                  y: "max",
                  autoKill: true,
                },
                duration: 0.4,
                ease: "power2.out",
              });
            }
          },
        },
      })
      .to({}, { duration: 0.5 })

      .to(elements.tab3Container, {
        autoAlpha: 0,
        y: 50,
        duration: 0.5,
        // force3D: true,
      })
      .to(
        elements.codeSection,
        {
          scale: 1.1,
          left: "150%",
          duration: 1,
          autoAlpha: 0,
          // force3D: true,
        },
        "+=0.5"
      )
      .set(
        elements.performanceReportImage,
        {
          autoAlpha: 0,
          transform: "translate(-50%, -50%)",
          left: "-100%",
        },
        "<"
      )
      .to(
        elements.performanceReportImage,
        {
          autoAlpha: 1,
          transform: "translate(-50%, -50%)",
          left: "50%",
          duration: 1,
          // force3D: true,
        },
        "<"
      )
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "-25%",
          "--gradient-1-before-left": "50%",
          "--gradient-1-before-width": "249%",
          "--gradient-1-before-height": "148%",
          "--gradient-1-before-border-radius": "9368.539px",
          "--gradient-1-before-blur": "304.4775085449219px",
          "--gradient-1-after-top": "102%",
          "--gradient-1-after-left": "50%",
          "--gradient-1-after-width": "291%",
          "--gradient-1-after-height": "173%",
          "--gradient-1-after-border-radius": "9368.539px",
          "--gradient-1-after-blur": "468.4269104003906px",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "50%",
          "--gradient-2-before-left": "50%",
          "--gradient-2-before-width": "120%",
          "--gradient-2-before-height": "71%",
          "--gradient-2-before-border-radius": "9368.539px",
          "--gradient-2-before-blur": "468.4269104003906px",
          "--gradient-2-after-top": "50%",
          "--gradient-2-after-left": "50%",
          "--gradient-2-after-width": "79%",
          "--gradient-2-after-height": "47%",
          "--gradient-2-after-border-radius": "5408.226px",
          "--gradient-2-after-blur": "187.3707733154297px",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.summaryTabContainer,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )

      .to(
        elements.summaryTabContainer,
        {
          autoAlpha: 0,
          y: 50,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.performanceReportImage,
        {
          autoAlpha: 0,
          transform: "translate(-50%, -50%)",
          left: "-100%",
          duration: 1,
          // force3D: true,
        },
        "+=0.5"
      )
      .to(
        elements.gradient1,
        {
          "--gradient-1-before-top": "-100%",
          "--gradient-1-after-top": "-20%",
          duration: 1,
        },
        "<"
      )
      .to(
        elements.gradient2,
        {
          "--gradient-2-before-top": "-32%",
          "--gradient-2-after-top": "-32%",
          duration: 1,
        },
        "<"
      )
      .set(
        elements.sessionReplayImage,
        {
          autoAlpha: 0,
          transform: "translate(-50%, -50%)",
          left: "-100%",
        },
        "<"
      )
      .to(
        elements.sessionReplayImage,
        {
          autoAlpha: 1,
          transform: "translate(-50%, -50%)",
          left: "40%",
          duration: 1,
          // force3D: true,
        },
        "<0.2"
      )
      .to(
        elements.sessionTabContainer,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          // force3D: true,
        },
        "+=0.5"
      )
      .to({}, { duration: 0.5 });

    // Cleanup function with better memory management
    return () => {
      // Kill all ScrollTriggers
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      elements = null;

      // Kill timeline
      if (tl) tl.kill();
    };
  }, []);

  return null;
};

export { useScrollAnimationHook };
