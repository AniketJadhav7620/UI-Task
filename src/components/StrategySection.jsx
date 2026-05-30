import "../styles/strategy.css";
import "../styles/global.css"

import strategyImage from "../assets/images/strategy.jpg";

function StrategySection() {
  return (
    <section className="section strategy">

      <div className="container">

        {/* HEADING */}

        <div className="section-head">

          <h2>
            Our business strategy has helped many
            businesses across the globe
          </h2>

          <p>
            Lorem ipsum dolor sit amet consectetur.
            Elementum nisl duis tortor sed.
            Suspendisse lobortis vitae quis vehicula
            pellentesque sit id
          </p>

        </div>

        {/* STATS */}

        <div className="stats">

          <div className="stat">
            <div className="stat-label">
              Clients
            </div>

            <div className="stat-value">
              12K
            </div>
          </div>

          <div className="stat">
            <div className="stat-label">
              Annual growth
            </div>

            <div className="stat-value">
              55%
            </div>
          </div>

          <div className="stat">
            <div className="stat-label">
              No of projects
            </div>

            <div className="stat-value">
              5K
            </div>
          </div>

          <div className="stat">
            <div className="stat-label">
              Positive ratings
            </div>

            <div className="stat-value">
              80%
            </div>
          </div>

        </div>

        {/* IMAGE */}

        <div className="strategy-image">

          <img
            src={strategyImage}
            alt="Strategy"
          />

        </div>

      </div>

    </section>
  );
}

export default StrategySection;