import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function Recommendations({ category, excludeId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (p) =>
            p.category === category &&
            p._id !== excludeId
        );

        setProducts(filtered.slice(0, 4)); // show max 4
      })
      .catch((err) => console.error("Recommendation error", err));
  }, [category, excludeId]);

  if (products.length === 0) return null;

  return (
    <div style={{ marginTop: "40px" }}>
      <h3>You may also like</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
