import { useState } from "react";
import Navbar from "../components/Navbar.jsx";

function LeaveManagement() {
  const role = localStorage.getItem("userRole");

  const loggedInName =
    localStorage.getItem("userName") || "Employee";

  // Load leave requests from localStorage
  const [leaves, setLeaves] = useState(() => {
    const savedLeaves =
      JSON.parse(localStorage.getItem("leaveRequests")) || [];

    return savedLeaves;
  });

  const employeeName = loggedInName;

  const [leaveType, setLeaveType] = useState("Casual");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  // Submit leave request
  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeave = {
      id: Date.now(),
      employeeName: employeeName,
      leaveType: leaveType,
      fromDate: fromDate,
      toDate: toDate,
      reason: reason,
      status: "Pending",
    };

    const updatedLeaves = [...leaves, newLeave];

    setLeaves(updatedLeaves);

    localStorage.setItem(
      "leaveRequests",
      JSON.stringify(updatedLeaves)
    );

    // Clear form
    setLeaveType("Casual");
    setFromDate("");
    setToDate("");
    setReason("");

    alert("Leave request submitted successfully!");
  };

  // Approve or reject leave
  const updateStatus = (id, status) => {
    const updatedLeaves = leaves.map((leave) =>
      leave.id === id
        ? { ...leave, status: status }
        : leave
    );

    setLeaves(updatedLeaves);

    localStorage.setItem(
      "leaveRequests",
      JSON.stringify(updatedLeaves)
    );
  };

  // Employees see only their own leaves
  const visibleLeaves =
    role === "hr"
      ? leaves
      : leaves.filter(
          (leave) =>
            leave.employeeName === loggedInName
        );

  return (
    <div>
      <Navbar />

      <main className="dashboard">
        <h1>Leave Management</h1>

        <p className="welcome-text">
          {role === "hr"
            ? "Review and manage employee leave requests."
            : "Apply for leave and track your requests."}
        </p>

        {/* Employee Leave Form */}
        {role === "employee" && (
          <div className="employee-form-card">
            <h2>Apply for Leave</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Employee Name"
                value={employeeName}
                readOnly
              />

              <select
                value={leaveType}
                onChange={(e) =>
                  setLeaveType(e.target.value)
                }
              >
                <option value="Casual">
                  Casual Leave
                </option>

                <option value="Sick">
                  Sick Leave
                </option>

                <option value="Earned">
                  Earned Leave
                </option>

                <option value="Emergency">
                  Emergency Leave
                </option>
              </select>

              <label>From Date</label>

              <input
                type="date"
                value={fromDate}
                onChange={(e) =>
                  setFromDate(e.target.value)
                }
                required
              />

              <label>To Date</label>

              <input
                type="date"
                value={toDate}
                onChange={(e) =>
                  setToDate(e.target.value)
                }
                required
              />

              <textarea
                placeholder="Reason for leave"
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
                required
                rows="4"
              />

              <button type="submit">
                Submit Leave Request
              </button>
            </form>
          </div>
        )}

        {/* Leave Requests */}
        <div className="employee-list">
          <h2>
            {role === "hr"
              ? "All Leave Requests"
              : "My Leave Requests"}
          </h2>

          {visibleLeaves.length === 0 ? (
            <p className="no-results">
              No leave requests found.
            </p>
          ) : (
            visibleLeaves
              .slice()
              .reverse()
              .map((leave) => (
                <div
                  className="employee-card"
                  key={leave.id}
                >
                  <div className="employee-info">
                    <h3>
                      {leave.employeeName}
                    </h3>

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
                      <strong>Reason:</strong>{" "}
                      {leave.reason}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      {leave.status}
                    </p>
                  </div>

                  {/* HR Actions */}
                  {role === "hr" &&
                    leave.status === "Pending" && (
                      <div className="employee-actions">
                        <button
                          onClick={() =>
                            updateStatus(
                              leave.id,
                              "Approved"
                            )
                          }
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(
                              leave.id,
                              "Rejected"
                            )
                          }
                        >
                          Reject
                        </button>
                      </div>
                    )}
                </div>
              ))
          )}
        </div>
      </main>
    </div>
  );
}

export default LeaveManagement;