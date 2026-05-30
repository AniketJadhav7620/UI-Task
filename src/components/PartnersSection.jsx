import "../styles/partners.css";
import "../styles/global.css"

function PartnersSection() {
  return (
    <section className="section">

      <div className="container">

        {/* HEADING */}

        <div className="section-head">

          <h2>
            Our Partners
          </h2>

        </div>

        {/* PARTNERS */}

        <div className="partners-row">

          <div className="partner">
            <span className="partner-mark">◆</span>
            <span>logoipsum</span>
          </div>

          <div className="partner">
            <span className="partner-mark">◆</span>
            <span>logoipsum</span>
          </div>

          <div className="partner">
            <span className="partner-mark">◆</span>
            <span>logoipsum</span>
          </div>

          <div className="partner">
            <span className="partner-mark">◆</span>
            <span>logoipsum</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default PartnersSection;