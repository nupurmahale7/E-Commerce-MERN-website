const Admin = () => {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        <div style={cardStyle}>
          <h3>Orders</h3>
          <p>Manage customer orders</p>
        </div>

        <div style={cardStyle}>
          <h3>Products</h3>
          <p>Add / Edit products</p>
        </div>

        <div style={cardStyle}>
          <h3>Users</h3>
          <p>View registered users</p>
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "200px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

export default Admin;
