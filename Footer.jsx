const Footer = () => {
  return (
    <footer style={footerStyle}>
      <p>
        © {new Date().getFullYear()} AI E-Commerce.  
        All transactions are secure. This is a demo project for learning purposes.
      </p>
      <p style={{ fontSize: "13px", marginTop: "5px" }}>
        CTS Note: Payments are simulated • No real money involved
      </p>
    </footer>
  );
};

const footerStyle = {
  marginTop: "40px",
  padding: "20px",
  textAlign: "center",
  backgroundColor: "#f5f5f5",
  color: "#555",
};

export default Footer;
