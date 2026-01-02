function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div className="card">
          <h3>Courses</h3>
          <p>3 Available</p>
        </div>

        <div className="card">
          <h3>Students</h3>
          <p>5 Registered</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;



