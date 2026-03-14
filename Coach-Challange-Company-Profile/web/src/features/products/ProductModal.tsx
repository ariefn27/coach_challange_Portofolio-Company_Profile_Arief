import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Product } from "./Product.data";

interface ProductModalProps {
  product: Product | null;
  close: () => void;
}

const ProductModal = ({ product, close }: ProductModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [close]);

  if (!product) return null;

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : q));

  /* CHECKOUT FUNCTION */
  const handleCheckout = () => {
    close(); // tutup modal
    navigate("/request-sample"); // pindah ke halaman Request Sample
  };

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close}>
          ✕
        </button>

        <div className="modal-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="modal-info">
          <h2>{product.name}</h2>

          <p className="product-desc">
            Premium coconut charcoal briquettes produced from 100% natural
            coconut shells. Laboratory tested for low ash content, high heat
            output and long burning duration up to 2–3 hours.
          </p>

          <p className="minimum-order">
            Minimum Order: <strong>1 Ton</strong>
          </p>

          <div className="quantity-box">
            <button onClick={decrease}>-</button>
            <span>{quantity} Ton</span>
            <button onClick={increase}>+</button>
          </div>

          <div className="modal-actions">
            <button className="cart-btn">Add to Cart</button>

            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
