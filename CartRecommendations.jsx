import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function CartRecommendations({ cartItems }) {
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    if (!cartItems || cartItems.length === 0) return;

    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((products) => {
        const cartCategories = cartItems.map((item) => item.category);
        const cartIds = cartItems.map((item) => item._id);

        const filtered = products.filter(
          (p) =>
            cartCategories.includes(p.category) &&
            !cartIds.includes(p._id)
        );

        setRecommended(filtered.slice(0, 2)); // max 4
      })
      .catch((err) =>
        console.error("Cart recommendation error", err)
      );
  }, [cartItems]);

  if (recommended.length === 0) return null;

  return (
    <div style={{ marginTop: "40px" }}>
      <h3>Recommended for you</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {recommended.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
