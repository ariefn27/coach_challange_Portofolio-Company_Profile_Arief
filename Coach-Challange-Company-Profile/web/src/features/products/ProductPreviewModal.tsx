import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

type Product = {
  name: string;
  description: string;
  images: string[];
  specs: string[];
  purchaseTerms: string[];
};

type Props = {
  product: Product | null;
  onClose: () => void;
};

const ProductPreviewModal = ({ product, onClose }: Props) => {
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [product]);

  if (!product) return null;

  /* =========================
     CHECKOUT → REQUEST SAMPLE
  ========================= */

  const handleCheckout = () => {
    navigate("/request-sample");
  };

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        {/* CLOSE BUTTON */}

        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-top">
          {/* LEFT IMAGE */}

          <div className="modal-images">
            <img
              src={product.images[activeImage]}
              className="modal-main-image"
              alt={product.name}
            />

            <div className="modal-thumbnails">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={activeImage === i ? "thumb active" : "thumb"}
                  onClick={() => setActiveImage(i)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className="modal-info">
            <h2>{product.name}</h2>

            <p>{product.description}</p>

            {/* PURCHASE TERMS */}

            <div className="purchase-terms">
              <h4>Purchase Terms</h4>

              <ul>
                {product.purchaseTerms.map((term, i) => (
                  <li key={i}>{term}</li>
                ))}
              </ul>
            </div>

            {/* CHECKOUT BUTTON */}

            <div className="modal-buttons">
              <button className="checkout-btn" onClick={handleCheckout}>
                Request Sample
              </button>
            </div>

            {/* SPECIFICATIONS */}

            <div className="modal-section">
              <h3>Product Specifications</h3>

              <ul>
                {product.specs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>

            {/* DESCRIPTION */}

            <div className="modal-section">
              <h3>Product Description</h3>

              {product.name === "Shisha Charcoal" && (
                <p>
                  <strong>Shisha Charcoal (Cubes)</strong>
                  <br />
                  <br />
                  "The Gold Standard for Hookah Enthusiasts"
                  <br />
                  <br />
                  Designed for premium hookah sessions with stable heat control.
                  <br />
                  <br />
                  <strong>Key Advantages:</strong>
                  <br />
                  Completely odorless and smokeless.
                  <br />
                  <br />
                  <strong>Lab Results:</strong>
                  <br />
                  Ash content below 2% producing clean white ash.
                  <br />
                  <br />
                  <strong>Performance:</strong>
                  <br />
                  Stable heat for 2–2.5 hours.
                  <br />
                  <br />
                  <strong>Durability:</strong>
                  <br />
                  High density briquettes with strong drop resistance.
                </p>
              )}

              {product.name === "BBQ Charcoal" && (
                <p>
                  <strong>BBQ Charcoal (Pillow/Briquettes)</strong>
                  <br />
                  <br />
                  "High-Caloric Power for Culinary Excellence"
                  <br />
                  <br />
                  Designed for professional grilling and BBQ applications.
                  <br />
                  <br />
                  <strong>Main Advantage:</strong>
                  <br />
                  High calorific value producing strong and even heat.
                  <br />
                  <br />
                  <strong>Lab Result:</strong>
                  <br />
                  Fixed Carbon above 80%.
                  <br />
                  <br />
                  <strong>Safety:</strong>
                  <br />
                  100% natural coconut shell charcoal without chemicals.
                  <br />
                  <br />
                  <strong>Efficiency:</strong>
                  <br />
                  Long burning duration reduces charcoal usage.
                </p>
              )}

              {product.name === "Hexagonal Charcoal" && (
                <p>
                  <strong>Hexagonal Charcoal (Long-Burning)</strong>
                  <br />
                  <br />
                  "The Heavy-Duty Choice for Restaurants & Industrial Use"
                  <br />
                  <br />
                  Ideal for restaurants and industrial grilling operations.
                  <br />
                  <br />
                  <strong>Main Advantage:</strong>
                  <br />
                  Central airflow hole creates consistent combustion.
                  <br />
                  <br />
                  <strong>Lab Result:</strong>
                  <br />
                  Moisture content below 5%.
                  <br />
                  <br />
                  <strong>Performance:</strong>
                  <br />
                  Longest burning duration among briquette types.
                  <br />
                  <br />
                  <strong>Integrity:</strong>
                  <br />
                  Minimal sparks and strong briquette structure.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPreviewModal;
