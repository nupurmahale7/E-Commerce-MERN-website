import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/"); // ✅ Welcome page (DEFAULT)
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>ShopEase</h2>

      <div style={styles.links}>
        {/* ✅ Home should go to /home */}
        <Link to="/home">Home</Link>


        <Link to="/about">About</Link>
        <Link to="/cart">Cart</Link>

        {/* ✅ Use Link instead of <a> */}
        <Link to="/my-orders">My Orders</Link>

        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin</Link>

        {/* ✅ Logout button (unchanged styling) */}
        <button
          onClick={handleLogout}
          style={{
            background: "transparent",
            border: "1px solid #fff",
            color: "#fff",
            cursor: "pointer",
            padding: "5px 10px",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "#111",
    color: "#fff",
  },
  logo: {
    margin: 0,
  },
  links: {
    display: "flex",
    gap: "20px",
  },
};
