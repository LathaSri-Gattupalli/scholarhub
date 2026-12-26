const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Welcome to ScholarHub Dashboard</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h2>0</h2>
          <p>Bookmarks</p>
        </div>

        <div className="stat-card">
          <h2>0</h2>
          <p>Applied</p>
        </div>

        <div className="stat-card">
          <h2>0</h2>
          <p>Upcoming Deadlines</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;