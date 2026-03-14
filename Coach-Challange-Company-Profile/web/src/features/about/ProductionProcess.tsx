import "../../styles/company.css";

const ProductionProcess = () => {
  return (
    <section className="production">
      <div className="production-container">
        <h2>Our Production Process</h2>

        <div className="process-grid">
          <div className="process-step">
            <h3>1. Coconut Shell Collection</h3>
            <p>
              We collect high quality coconut shells as the main raw material.
            </p>
          </div>

          <div className="process-step">
            <h3>2. Carbonization</h3>
            <p>
              The shells are burned in controlled conditions to produce
              charcoal.
            </p>
          </div>

          <div className="process-step">
            <h3>3. Briquette Pressing</h3>
            <p>Charcoal powder is compressed into briquette shapes.</p>
          </div>

          <div className="process-step">
            <h3>4. Quality Control</h3>
            <p>Every batch is tested for heat, ash level, and durability.</p>
          </div>

          <div className="process-step">
            <h3>5. Export Packaging</h3>
            <p>
              The briquettes are packed securely for international shipping.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductionProcess;
