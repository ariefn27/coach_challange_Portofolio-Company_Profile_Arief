import { useState } from "react";
import "../../styles/products-preview.css";
import "../../styles/product-preview-modal.css";

import shisha1 from "../../assets/images/products/shisha-1.png";
import shisha2 from "../../assets/images/products/shisha-2.png";
import shisha3 from "../../assets/images/products/shisha-3.png";

import bbq1 from "../../assets/images/products/bbq-1.png";
import bbq2 from "../../assets/images/products/bbq-2.png";
import bbq3 from "../../assets/images/products/bbq-3.png";

import hex1 from "../../assets/images/products/hex-1.png";
import hex2 from "../../assets/images/products/hex-2.png";
import hex3 from "../../assets/images/products/hex-3.png";

import ProductPreviewModal from "../products/ProductPreviewModal";

type Product = {
  name: string;
  description: string;
  images: string[];
  specs: string[];
  purchaseTerms: string[];
};

const products: Product[] = [
  {
    name: "Shisha Charcoal",
    description: "Premium coconut charcoal designed for hookah sessions.",
    images: [shisha1, shisha2, shisha3],
    specs: [
      "Low ash content",
      "High heat output",
      "Burning duration 2–3 hours",
      "Smokeless",
      "Odorless",
      "100% coconut shell charcoal",
    ],
    purchaseTerms: [
      "Minimum order: 1 Ton",
      "Packaging: 10kg master box",
      "Payment: Bank Transfer / LC",
      "Shipping: FOB Indonesia",
    ],
  },
  {
    name: "BBQ Charcoal",
    description: "High heat charcoal ideal for grilling and barbecue.",
    images: [bbq1, bbq2, bbq3],
    specs: [
      "Low ash content",
      "Long burning time",
      "High temperature output",
      "Natural coconut charcoal",
    ],
    purchaseTerms: [
      "Minimum order: 1 Ton",
      "Packaging: 10kg master box",
      "Payment: Bank Transfer",
      "Shipping: FOB Indonesia",
    ],
  },
  {
    name: "Hexagonal Charcoal",
    description: "Long burning hex charcoal suitable for restaurants.",
    images: [hex1, hex2, hex3],
    specs: [
      "Hexagonal shape with airflow hole",
      "High density charcoal",
      "Long burning duration",
      "Low smoke",
    ],
    purchaseTerms: [
      "Minimum order: 1 Ton",
      "Packaging: 10kg master box",
      "Payment: Bank Transfer",
      "Shipping: FOB Indonesia",
    ],
  },
];

const ProductsPreview = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <section className="products-preview">
        <div className="products-container">
          <h2>Our Products</h2>
          <p>Premium coconut charcoal briquettes for global markets</p>

          <div className="products-grid">
            {products.map((product, index) => (
              <div className="product-card" key={index}>
                <img src={product.images[0]} alt={product.name} />

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <button onClick={() => setSelectedProduct(product)}>
                  View Product
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductPreviewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
};

export default ProductsPreview;
