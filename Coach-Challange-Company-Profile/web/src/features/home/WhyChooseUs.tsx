import "../../styles/why-choose-us.css";

const WhyChooseUs = () => {
  return (
    <section className="why">
      <h2>Why Choose Our Charcoal</h2>

      <div className="why-grid">
        <div className="why-card">
          <h3>Long Burning</h3>
          <p>Burns longer than standard charcoal.</p>
        </div>

        <div className="why-card">
          <h3>Low Ash</h3>
          <p>Clean burning with minimal ash.</p>
        </div>

        <div className="why-card">
          <h3>Eco Friendly</h3>
          <p>Made from natural coconut shells.</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
