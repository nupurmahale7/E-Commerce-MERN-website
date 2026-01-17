import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");

  const handlePayment = () => {
    setTimeout(() => {
      navigate("/success");
    }, 800);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Payment</h2>

      <p>Select Payment Method</p>

      <div style={{ margin: "20px 0", textAlign: "left", display: "inline-block" }}>
        <label>
          <input
            type="radio"
            name="payment"
            value="card"
            checked={method === "card"}
            onChange={() => setMethod("card")}
          />{" "}
          Credit / Debit Card
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="payment"
            value="upi"
            checked={method === "upi"}
            onChange={() => setMethod("upi")}
          />{" "}
          UPI
        </label>
        <br />

        <label>
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={method === "cod"}
            onChange={() => setMethod("cod")}
          />{" "}
          Cash on Delivery
        </label>
      </div>

      <br />

      <button
        onClick={handlePayment}
        style={{
          padding: "10px 25px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Pay Now
      </button>
    </div>
  );
}
