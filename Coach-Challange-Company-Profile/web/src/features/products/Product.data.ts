import shisha from "../../assets/images/products/shisha.png";
import bbq from "../../assets/images/products/barbeque-charcoal.png";
import hex from "../../assets/images/products/hexagonal-charcoal.png";

export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Shisha Charcoal",
    description: "Premium coconut charcoal for shisha use.",
    image: shisha,
  },
  {
    id: 2,
    name: "BBQ Charcoal",
    description: "Long burning charcoal for barbecue cooking.",
    image: bbq,
  },
  {
    id: 3,
    name: "Hexagonal Charcoal",
    description: "Hexagonal briquettes with hole for better airflow.",
    image: hex,
  },
];
