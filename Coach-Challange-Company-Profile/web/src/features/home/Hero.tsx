import { Link } from "react-router-dom";
import "../../styles/hero.css";
import heroBg from "../../assets/images/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>
            Premium Coconut Charcoal <br />
            Briquettes Exporter
          </h1>

          <p>
            High quality eco-friendly coconut shell charcoal briquettes
            manufactured in Indonesia for BBQ and shisha markets worldwide.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
