import { useState } from "react";
import Navbar from "../components/Navbar.jsx";

function EmployeeProfile() {
  const loggedInName =
    localStorage.getItem("userName") || "Employee";

  const loggedInEmail =
    localStorage.getItem("userEmail") || "";

  // Load saved profile
  const [profile, setProfile] = useState(() => {
    const savedProfile =
      localStorage.getItem("employeeProfile");

    if (savedProfile) {
      return JSON.parse(savedProfile);
    }

    return {
      name: loggedInName,
      email: loggedInEmail,
      phone: "",
      department: "",
      position: "",
    };
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "employeeProfile",
      JSON.stringify(profile)
    );

    // Keep login information updated
    localStorage.setItem("userName", profile.name);
    localStorage.setItem("userEmail", profile.email);

    setMessage("Profile updated successfully! ✅");
  };

  return (
    <div>
      <Navbar />

      <main className="dashboard">
        <h1>My Profile</h1>

        <p className="welcome-text">
          View and update your personal information.
        </p>

        <div className="employee-form-card">
          <h2>Personal Information</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={profile.name}
              onChange={handleChange}
              required
            />

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={profile.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={profile.phone}
              onChange={handleChange}
              required
            />

            <label>Department</label>

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={profile.department}
              onChange={handleChange}
              required
            />

            <label>Position</label>

            <input
              type="text"
              name="position"
              placeholder="Position"
              value={profile.position}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Save Profile
            </button>
          </form>

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default EmployeeProfile;