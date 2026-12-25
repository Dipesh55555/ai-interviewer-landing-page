import { forwardRef, useState } from "react";
import { FAQ_DATA } from "../utils/constants";
import { getAssetPath } from "../utils/assets";

const FAQSection = forwardRef((props, ref) => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section
      ref={ref}
      id="faq"
      className="faq-section animate-on-scroll animate-stagger-children"
      data-section-id="faq"
    >
      <div className="faq-header">
        <h2 className="faq-heading">FAQ</h2>
      </div>

      <div className="faq-list" ref={props.faqListRef}>
        {FAQ_DATA.map((faq) => (
          <div
            key={faq.id}
            className={`faq-item ${openFAQ === faq.id ? "open" : ""}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(faq.id)}
              aria-expanded={openFAQ === faq.id}
            >
              <span className="faq-question-heading">{faq.question}</span>
              <img
                src={getAssetPath("assets/images/chevron-icon.svg")}
                alt="chevron"
                className={`faq-chevron ${openFAQ === faq.id ? "rotated" : ""}`}
                aria-hidden="true"
              />
            </button>
            <div className={`faq-answer ${openFAQ === faq.id ? "open" : ""}`}>
              <p className="faq-answer-text">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

FAQSection.displayName = "FAQSection";

export default FAQSection;
