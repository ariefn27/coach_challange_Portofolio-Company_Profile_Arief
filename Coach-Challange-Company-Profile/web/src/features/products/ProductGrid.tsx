import ProductCard from "./ProductCard";
import { products } from "./Product.data";
import type { Product } from "./Product.data";

interface ProductGridProps {
  openModal: (product: Product) => void;
}

const ProductGrid = ({ openModal }: ProductGridProps) => {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onClick={openModal} />
      ))}
    </div>
  );
};

export default ProductGrid;
