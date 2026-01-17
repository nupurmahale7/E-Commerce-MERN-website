import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ added
  const navigate = useNavigate();

  const handleRegister = async () => {
    await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    localStorage.setItem("hasVisited", "true");

    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start", // ✅ top
        paddingTop: "60px", // ✅ spacing from top
      }}
    >
      <div
        style={{
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          width: "320px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Register</h2>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
        <br /><br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
        <br /><br />

        {/* 🔐 Password + Show/Hide */}
        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "9px",
              cursor: "pointer",
              fontSize: "12px",
              color: "#007bff",
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <br />

        <button
          onClick={handleRegister}
          style={{ width: "100%", padding: "10px", cursor: "pointer" }}
        >
          Register
        </button>

        {/* 🔗 Login link */}
        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Already signed up?{" "}
          <span
            style={{ color: "#007bff", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
