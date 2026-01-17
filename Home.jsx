import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products", err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchCategory =
      category === "All" ||
      p.category.toLowerCase() === category.toLowerCase();

    const matchSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading products...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Products</h1>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "20px",
        }}
      />

      {/* Categories */}
      <div style={{ margin: "20px 0" }}>
        <button onClick={() => setCategory("All")}>All</button>{" "}
        <button onClick={() => setCategory("men clothes")}>Men Clothes</button>{" "}
        <button onClick={() => setCategory("women clothes")}>Women Clothes</button>{" "}
        <button onClick={() => setCategory("soft toys")}>Soft Toys</button>{" "}
        <button onClick={() => setCategory("electronics")}>Electronics</button>{" "}
        <button onClick={() => setCategory("home decor")}>Home Decor</button>{" "}
        <button onClick={() => setCategory("makeup")}>Makeup</button>{" "}
        <button onClick={() => setCategory("skincare")}>Skincare</button>{" "}
        <button onClick={() => setCategory("footwear")}>Footwear</button>{" "}
        <button onClick={() => setCategory("accessories")}>Accessories</button>
      </div>

      {/* Products Grid */}
      <div style={gridStyle}>
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))
        )}
      </div>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};
