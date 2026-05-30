import "../styles/hero.css";
import "../styles/global.css"
import heroImage from "../assets/images/hero.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-grid">

        {/* LEFT CONTENT */}
        <div className="hero-text">

          <h1>
            Great design <br />
            is invisible
          </h1>

          <p>
            Lorem ipsum dolor sit amet consectetur
          </p>

          <div>
            <a href="#" className="btn">
              Button
            </a>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <img src={heroImage} alt="Hero" />
        </div>

      </div>

    </section>
  );
}

export default Hero;