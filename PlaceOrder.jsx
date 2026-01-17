const placeOrder = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        items: cartItems,
        totalAmount: totalPrice,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.log("Order error:", data);
      throw new Error("Order failed");
    }

    alert("Order placed successfully");
    clearCart();
    navigate("/myorders");
  } catch (error) {
    console.log("Checkout error:", error);
    alert("Something went wrong while placing order");
  }
};
