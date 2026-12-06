import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

function EmployeeDashboard() {

    const name =
  localStorage.getItem("userName") || "Employee";

const email =
  localStorage.getItem("userEmail") || "Not available";

const [leaves] = useState(() => {
  const savedLeaves =
    JSON.parse(localStorage.getItem("leaveRequests")) || [];

  return savedLeaves.filter(
    (leave) => leave.employeeName === name
  );
});

  const pending = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approved = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const rejected = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  return (
    <div>
      <Navbar />

      <main className="dashboard">

        <h1>Employee Dashboard</h1>

        <p className="welcome-text">
          Welcome, {name}! 👋
        </p>

        <div className="profile-summary">

          <h2>My Information</h2>

          <p>
            <strong>Name:</strong> {name}
          </p>

          <p>
            <strong>Email:</strong> {email}
          </p>

        </div>

        <div className="stats-container">

          <div className="stat-card">
            <h2>{leaves.length}</h2>
            <p>Total Leave Requests</p>
          </div>

          <div className="stat-card">
            <h2>{pending}</h2>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h2>{approved}</h2>
            <p>Approved</p>
          </div>

          <div className="stat-card">
            <h2>{rejected}</h2>
            <p>Rejected</p>
          </div>

        </div>

        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <div className="action-buttons">

            <Link to="/employee-profile">
              <button>
                My Profile
              </button>
            </Link>

            <Link to="/leave-management">
              <button>
                Apply for Leave
              </button>
            </Link>

          </div>

        </div>

      </main>
    </div>
  );
}

export default EmployeeDashboard;