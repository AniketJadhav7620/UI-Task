import "../styles/footer.css";
import "../styles/global.css"
import logo from "../assets/images/logo.png";

function FooterSection() {
  return (
    <footer className="section footer">

      <div className="container">

        {/* CTA BAR */}

        <div className="cta-bar reveal in">

          <div>

            <h3>
              Need more information?
            </h3>

            <p>
              Write your concern to us and our specialist
              will get back to you.
            </p>

          </div>

          <a href="/" className="btn">
            Button
          </a>

        </div>

        {/* FOOTER COLUMNS */}

        <div className="footer-cols">

          {/* COLUMN 1 */}

          <div>

            <div className="logo">
              
              <img
                src={logo}
                alt="Logo"
                className="logo-img"
              />
            </div>

            <p className="footer-about">
              Amet minim mollit non deserunt
              ullamco est sit aliqua dolor do amet
              sintelit officia consequat
            </p>

          </div>

          {/* COLUMN 2 */}

          <div>

            <h4>
              Heading
            </h4>

            <ul>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

            </ul>

          </div>

          {/* COLUMN 3 */}

          <div>

            <h4>
              Heading
            </h4>

            <ul>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

            </ul>

          </div>

          {/* COLUMN 4 */}

          <div>

            <h4>
              Heading
            </h4>

            <ul>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

              <li><a href="/">Link here</a></li>

            </ul>

          </div>

          {/* SOCIAL */}

          <div>

            <h4>
              Connect with us
            </h4>

            <div className="socials">

              <a href="/" aria-label="facebook">
                f
              </a>

              <a href="/" aria-label="twitter">
                𝕏
              </a>

              <a href="/" aria-label="instagram">
                ◎
              </a>

              <a href="/" aria-label="linkedin">
                in
              </a>

            </div>

          </div>

        </div>

      </div>


    </footer>
  );
}

export default FooterSection;