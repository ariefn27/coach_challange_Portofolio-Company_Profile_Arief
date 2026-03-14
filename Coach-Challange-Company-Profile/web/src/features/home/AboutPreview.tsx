import { Link } from "react-router-dom";
import "../../styles/company.css";

const AboutPreview = () => {
  return (
    <section className="company-preview">
      <div className="company-preview-container">
        <h2>About PT. Indo Prima Baitya</h2>

        <p>
          PT. Indo Prima Baitya is an Indonesian exporter of premium coconut
          charcoal briquettes supplying international shisha and BBQ markets. We
          focus on delivering consistent quality and reliable supply for global
          partners.
        </p>

        {/* STATS */}
        <div className="company-stats">
          <div className="stat">
            <h3>10+</h3>
            <span>Years Experience</span>
          </div>

          <div className="stat">
            <h3>15+</h3>
            <span>Export Countries</span>
          </div>

          <div className="stat">
            <h3>500+</h3>
            <span>Containers Shipped</span>
          </div>
        </div>

        <Link to="/about" className="company-btn">
          Learn More
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
