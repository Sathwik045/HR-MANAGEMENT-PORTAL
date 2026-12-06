import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("userRole");

  const logout = () => {
    localStorage.removeItem("userRole");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>HR Portal</h2>

      <div className="nav-links">
        <Link
          to={
            role === "hr"
              ? "/hr-dashboard"
              : "/employee-dashboard"
          }
        >
          Dashboard
        </Link>

        {role === "hr" && (
          <Link to="/employees">
            Employees
          </Link>
        )}

        {role === "employee" && (
  <Link to="/employee-profile">
    My Profile
  </Link>
)}
        <Link to="/leave-management">
          Leave Management
        </Link>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;