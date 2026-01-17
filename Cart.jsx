import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import CartRecommendations from "../components/CartRecommendations";



export default function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  // ✅ Safe total calculation (no crash)
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Your Cart is Empty</h2>
        <Link to="/">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>Your Cart</h2>

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "20px",
            borderBottom: "1px solid #ccc",
            paddingBottom: "10px",
            
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "100px" }}
          />
         

          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>

      <button onClick={() => navigate("/checkout")}>
        Proceed to Checkout
        
      </button>
      <CartRecommendations cartItems={cartItems} />

    </div>
  );
}
