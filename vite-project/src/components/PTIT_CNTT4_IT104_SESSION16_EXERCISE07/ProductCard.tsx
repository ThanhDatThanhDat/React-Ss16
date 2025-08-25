import React from "react";
import type { Product } from "./ProductList";
type Props = {
  product: Product;
  onAddToCart: () => void;
};
const formatPrice = (price: number) =>
  price.toLocaleString("vi-VN") + " đ";
const ProductCard = ({ product, onAddToCart }: Props) => (
  <div className="product-card">
    <img src={product.image} alt={product.name} className="product-img" />
    <div className="product-name">{product.name}</div>
    <div className="product-price">{formatPrice(product.price)}</div>
    <button className="product-btn" onClick={onAddToCart}>
      <i className="fas fa-shopping-cart"></i> Thêm vào giỏ hàng
    </button>
  </div>
);
export default ProductCard;