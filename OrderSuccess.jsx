import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1>✅ Order Successful!</h1>
      <p>Your order has been placed successfully.</p>

      <Link to="/">
        <button style={{ marginTop: "20px" }}>Back to Home</button>
      </Link>
    </div>
  );
}
