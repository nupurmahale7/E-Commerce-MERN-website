import { useEffect, useState } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    fetch("http://localhost:5000/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ CRITICAL
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("MY ORDERS RESPONSE 👉", data); // 🔍 DEBUG
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading your orders...</h2>;
  }

  if (orders.length === 0) {
    return <h2 style={{ padding: "30px" }}>No orders found</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "8px",
          }}
        >
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Total:</strong> ₹{order.totalAmount}</p>
          <p><strong>Payment:</strong> {order.paymentMethod}</p>
          <p><strong>Address:</strong> {order.address}</p>

          <h4>Items:</h4>
          {order.items.map((item, index) => (
            <p key={index}>
              {item.name} × {item.quantity} — ₹{item.price}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
