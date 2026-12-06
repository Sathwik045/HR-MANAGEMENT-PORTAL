import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

function HRDashboard() {
  const [employees] = useState(() => {
    const savedEmployees =
      JSON.parse(localStorage.getItem("employees")) || [];

    return savedEmployees;
  });

  const [leaves] = useState(() => {
    const savedLeaves =
      JSON.parse(localStorage.getItem("leaveRequests")) || [];

    return savedLeaves;
  });

  const totalEmployees = employees.length;

  const pendingLeaves = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approvedLeaves = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const rejectedLeaves = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  return (
    <div>
      <Navbar />

      <main className="dashboard">
        <h1>HR Dashboard</h1>

        <p className="welcome-text">
          Welcome HR! 👋 Manage your employees and HR operations.
        </p>

        {/* Statistics */}
        <div className="stats-container">
          <div className="stat-card">
            <h2>{totalEmployees}</h2>
            <p>Total Employees</p>
          </div>

          <div className="stat-card">
            <h2>{pendingLeaves}</h2>
            <p>Pending Leaves</p>
          </div>

          <div className="stat-card">
            <h2>{approvedLeaves}</h2>
            <p>Approved Leaves</p>
          </div>

          <div className="stat-card">
            <h2>{rejectedLeaves}</h2>
            <p>Rejected Leaves</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-buttons">
            <Link to="/employees">
              <button>👥 Manage Employees</button>
            </Link>

            <Link to="/leave-management">
              <button>📋 Manage Leave Requests</button>
            </Link>
          </div>
        </div>

        {/* Recent Leave Requests */}
        <div className="employee-list">
          <h2>Recent Leave Requests</h2>

          {leaves.length === 0 ? (
            <p className="no-results">
              No leave requests available.
            </p>
          ) : (
            leaves
              .slice(-5)
              .reverse()
              .map((leave) => (
                <div
                  className="employee-card"
                  key={leave.id}
                >
                  <div className="employee-info">
                    <h3>{leave.employeeName}</h3>

                    <p>
                      <strong>Leave Type:</strong>{" "}
                      {leave.leaveType}
                    </p>

                    <p>
                      <strong>From:</strong>{" "}
                      {leave.fromDate}
                    </p>

                    <p>
                      <strong>To:</strong>{" "}
                      {leave.toDate}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      {leave.status}
                    </p>
                  </div>
                </div>
              ))
          )}
        </div>
      </main>
    </div>
  );
}

export default HRDashboard;