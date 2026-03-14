import { useState } from "react";
import ProductGrid from "../features/products/ProductGrid";
import ProductModal from "../features/products/ProductModal";
import "../styles/products.css";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
}

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section className="products-page">
      <div className="products-header">
        <h1>Our Premium Charcoal Products</h1>
        <p>High quality coconut charcoal briquettes for global markets.</p>
      </div>

      <ProductGrid openModal={setSelectedProduct} />

      <ProductModal
        product={selectedProduct}
        close={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default Products;
