import "../styles/testimonials.css";
import "../styles/global.css"

import avatar1 from "../assets/images/avatar1.jpg";
import avatar2 from "../assets/images/avatar2.jpg";

function TestimonialsSection() {
  return (
    <section className="section">

      <div className="container">

        {/* HEADING */}

        <div className="section-head reveal in">

          <h2>
            Our happy clients
          </h2>

        </div>

        {/* TESTIMONIALS */}

        <div className="t-wrap reveal in">

          {/* LEFT ARROW */}

          <button
            className="t-arrow"
            aria-label="Previous"
          >
            ‹
          </button>

          {/* CARDS */}

          <div className="t-cards">

            {/* CARD 1 */}

            <div className="t-card">

              <p className="t-quote">
                Lorem ipsum dolor sit amet consectetur.
                Condimentum mauris vitae lobortis dignissim.
                Mauris ipsum erat lectus erat lectus.
              </p>

              <div className="t-author">

                <img
                  src={avatar1}
                  alt="Client"
                />

                <div>

                  <div className="t-name">
                    Jacqueline Wright
                  </div>

                  <div className="t-role">
                    Founder
                  </div>

                </div>

              </div>

            </div>

            {/* CARD 2 */}

            <div className="t-card">

              <p className="t-quote">
                Lorem ipsum dolor sit amet consectetur.
                Condimentum mauris vitae lobortis dignissim.
                Mauris ipsum erat lectus erat lectus.
              </p>

              <div className="t-author">

                <img
                  src={avatar2}
                  alt="Client"
                />

                <div>

                  <div className="t-name">
                    Jacqueline Wright
                  </div>

                  <div className="t-role">
                    Founder
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT ARROW */}

          <button
            className="t-arrow"
            aria-label="Next"
          >
            ›
          </button>

        </div>

        {/* DOTS */}

        {/* <div className="t-dots">

          <span className="t-dot active"></span>

          <span className="t-dot"></span>

          <span className="t-dot"></span>

          <span className="t-dot"></span>

        </div> */}

      </div>

    </section>
  );
}

export default TestimonialsSection;