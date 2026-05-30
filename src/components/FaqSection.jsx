import { useState } from "react";
import "../styles/faq.css";
import "../styles/global.css";
import faqImage from "../assets/images/faq.jpg";

function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "Lorem ipsum dolor sit amet consectetur",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Pulvinar arcu mauris in id sodales condimentum. Gravida arcu aliquet rutrum erat varius.",
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Pulvinar arcu mauris in id sodales condimentum.",
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Pulvinar arcu mauris in id sodales condimentum.",
    },
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        {/* IMAGE */}
        <div className="faq-image reveal in">
          <img src={faqImage} alt="FAQ" />
        </div>

        {/* FAQ CONTENT */}
        <div className="reveal in">
          <h2 className="faq-heading">
            Frequently asked questions
          </h2>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${
                  activeIndex === index ? "open" : ""
                }`}
              >
                <button
                  className="faq-q"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>

                  <span className="faq-icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className="faq-a"
                  style={{
                    display:
                      activeIndex === index ? "block" : "none",
                  }}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;