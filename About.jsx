export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div style={{ maxWidth: "700px", textAlign: "center" }}>
        <h2>About Us</h2>

        <p style={{ marginTop: "15px", fontSize: "16px", lineHeight: "1.6" }}>
          <strong>ShopEase</strong> is a modern, AI-powered e-commerce platform
          built using the <strong>MERN stack</strong>. Our goal is to provide a
          smooth, secure, and intelligent online shopping experience for users.
        </p>

        <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.6" }}>
          The platform features user authentication, cart management, order
          tracking, secure checkout, an admin dashboard, and an AI chatbot to
          assist users in real time.
        </p>

        <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.6" }}>
          ShopEase is designed as an academic and real-world project to
          demonstrate full-stack development skills, clean UI/UX design, and
          practical use of modern web technologies.
        </p>
      </div>
    </div>
  );
}
