import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Welcome() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  // ✅ SHOW ONLY AFTER COMPONENT IS READY
  useEffect(() => {
    setVisible(true);
  }, []);

  if (!visible) return null; // ⬅️ prevents flicker

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
        color: "#fff",
      }}
    >
      <div
        style={{
          textAlign: "center",
          animation: "fadeIn 0.8s ease-in-out",
        }}
      >
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
          Welcome to ShopEase
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "30px", opacity: 0.8 }}>
          Smart • Secure • AI-Powered Shopping
        </p>

        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "12px 32px",
            fontSize: "16px",
            borderRadius: "30px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            background: "#fff",
            color: "#000",
          }}
        >
          Get Started
        </button>
      </div>

      {/* animation */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(15px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
