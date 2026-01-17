import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

import Welcome from "./Welcome";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Cart from "./Cart";
import Checkout from "./Checkout";
import OrderSuccess from "./OrderSuccess";
import MyOrders from "./MyOrders";
import About from "./About";
import Admin from "./Admin";

export default function App() {
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!localStorage.getItem("token");

  // ✅ PREVENT FLICKER
  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return null; // ⬅️ IMPORTANT LINE

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/welcome" />
          }
        />

        <Route path="/welcome" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<OrderSuccess />} />
        <Route path="/my-orders" element={<MyOrders />} />

        <Route path="/admin" element={<Admin />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Chatbot />
      <Footer />
    </>
  );
}
