import "../styles/trust.css";
import "../styles/global.css"

import trustImage from "../assets/images/trust.jpg";

function TrustSection() {
  return (
    <section className="section">

      <div className="container">

        {/* SECTION HEADING */}

        <div className="section-head">

          <h1>
            Why our clients trust us
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur.
            Elementum nisl duis tortor sed.
            Suspendisse lobortis vitae quis vehicula
            pellentesque sit id.
          </p>

        </div>

        {/* GRID */}

        <div className="trust-grid">

          {/* LEFT IMAGES */}

          <div className="trust-images">

            <div className="img-box">
              <img src={trustImage} alt="Trust" />
            </div>

            <div className="img-box">
              <img src={trustImage} alt="Trust" />
            </div>

            <div className="img-box wide">
              <img src={trustImage} alt="Trust" />
            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div>

            <ul className="trust-list">

              <li>
                <span className="bullet">✓</span>

                <span>
                  Lorem ipsum dolor sit amet consectetur.
                  Elementum nisl duis tortor sed.
                </span>
              </li>

              <li>
                <span className="bullet">✓</span>

                <span>
                  Lorem ipsum dolor sit amet consectetur.
                  Elementum nisl duis tortor sed.
                </span>
              </li>

              <li>
                <span className="bullet">✓</span>

                <span>
                  Lorem ipsum dolor sit amet consectetur.
                  Elementum nisl duis tortor sed.
                </span>
              </li>

              <li>
                <span className="bullet">✓</span>

                <span>
                  Lorem ipsum dolor sit amet consectetur.
                  Elementum nisl duis tortor sed.
                </span>
              </li>

            </ul>

            <div className="trust-cta">

              <a href="#" className="btn tbtn">
                Button
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default TrustSection;