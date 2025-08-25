import React, { useState } from "react";
import ProductCard from "./ProductCard";
import Header from "./Header";
import "./ProductList.css";

export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "Điện thoại Iphone15 Promax",
    price: 20000000,
    image:
      "https://cdn2.fptshop.com.vn/unsafe/800x0/op_lung_iphone_16_pro_max_clear_case_with_magsafe_6_e469d27f73.jpg",
  },
  {
    id: 2,
    name: "Điện thoại Iphone7G",
    price: 3000000,
    image: "https://cdn.tgdd.vn/Products/Images/42/74110/iphone-7-gold-600x600.jpg",
  },
  {
    id: 3,
    name: "Điện thoại Samsung Galaxy",
    price: 21000000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPvaWs_C7kIIQoBTodDmkXXeAUP8d3ahEUvA&s",
  },
  {
    id: 4,
    name: "Điện thoại Iphone11 Promax",
    price: 21500000,
    image: "https://cdn.tgdd.vn/Products/Images/42/200533/iphone-11-pro-max-green-600x600.jpg",
  },
  {
    id: 5,
    name: "Điện thoại Samsung Pro Max",
    price: 22000000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/IPhone_5.png/1200px-IPhone_5.png",
  },
  {
    id: 6,
    name: "Điện thoại Iphone Galaxy",
    price: 22500000,
    image: "https://cdn.24h.com.vn/upload/1-2023/images/2023-02-06/picture-1-1675673777-477-width740height740.jpg",
  },
  {
    id: 7,
    name: "Điện thoại Oppo A9",
    price: 23000000,
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-reno-12pro-2.png",
  },
  {
    id: 8,
    name: "Điện thoại Oppo V5",
    price: 23500000,
    image: "https://cdn.viettablet.com/images/detailed/61/oppo-reno12-pro-anh-thuc-te-1.jpg",
  },
];

const formatPrice = (price: number) => {
  return price.toLocaleString("vi-VN") + " đ";
};

const ProductList = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => {
    const found = cart.find((item) => item.product.id === product.id);
    if (found) {
      const newCart = cart.map((item) => {
        if (item.product.id === product.id) {
          return { product: item.product, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      });
      setCart(newCart);
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id: number) => {
    const newCart = cart.map((item) => {
      if (item.product.id === id) {
        return { product: item.product, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCart(newCart);
  };

  const decreaseQuantity = (id: number) => {
    const newCart = cart
      .map((item) => {
        if (item.product.id === id) {
          return { product: item.product, quantity: item.quantity - 1 };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    setCart(newCart);
  };

  const removeFromCart = (id: number) => {
    const newCart = cart.filter((item) => item.product.id !== id);
    setCart(newCart);
  };

  const getTotalPrice = () => {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total += cart[i].product.price * cart[i].quantity;
    }
    return total;
  };

  return (
    <div>
      <Header />
      <div className="cart-toggle" onClick={() => setShowCart(!showCart)}>
        🛒
      </div>
      {showCart && (
        <div className="cart-popup">
          <h3>Giỏ hàng</h3>
          {cart.length === 0 ? (
            <p>Chưa có sản phẩm nào.</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} className="cart-img" />
                  <span className="cart-name">{item.product.name}</span>
                  <div className="cart-actions">
                    <button onClick={() => decreaseQuantity(item.product.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.product.id)}>+</button>
                    <button onClick={() => removeFromCart(item.product.id)}>🗑️</button>
                  </div>
                </div>
              ))}
              <hr />
              <div className="cart-total">Tổng tiền: {formatPrice(getTotalPrice())}</div>
            </div>
          )}
        </div>
      )}
      <h2>Danh sách sản phẩm</h2>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
