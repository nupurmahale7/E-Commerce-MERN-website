import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart, totalAmount } = useCart();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const placeOrder = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,

      },
      body: JSON.stringify({
        items: cartItems,
        totalAmount,
        paymentMethod,
        address,
        phone,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("ORDER FAILED RESPONSE:", data);
      alert("Order failed");
      return;
    }

    clearCart();
    navigate("/success");
  } catch (error) {
    console.error("Checkout error:", error);
    alert("Something went wrong");
  }
};


  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "400px",
        margin: "50px auto",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h2>Checkout</h2>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: "100%", marginBottom: "20px" }}
      />

      <h4>Payment Method</h4>

      <label>
        <input
          type="radio"
          checked={paymentMethod === "COD"}
          onChange={() => setPaymentMethod("COD")}
        />{" "}
        Cash on Delivery
      </label>
      <br />

      <label>
        <input
          type="radio"
          checked={paymentMethod === "UPI"}
          onChange={() => setPaymentMethod("UPI")}
        />{" "}
        UPI
      </label>
      <br />

      <label>
        <input
          type="radio"
          checked={paymentMethod === "CARD"}
          onChange={() => setPaymentMethod("CARD")}
        />{" "}
        Credit / Debit Card
      </label>

      <hr />

      <p><b>Total:</b> ₹{totalAmount}</p>

      <button
        onClick={placeOrder}
        style={{
          padding: "10px",
          width: "100%",
          background: "#000",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Place Order
      </button>
    </div>
  );
}
