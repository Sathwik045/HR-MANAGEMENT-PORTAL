import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";

function Employees() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    return savedEmployees
      ? JSON.parse(savedEmployees)
      : [
          {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            phone: "9876543210",
            department: "IT",
            position: "Frontend Developer",
          },
          {
            id: 2,
            name: "Priya Reddy",
            email: "priya@gmail.com",
            phone: "9876543211",
            department: "HR",
            position: "HR Executive",
          },
        ];
  });

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Save employees to localStorage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update employee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setEmployees(
        employees.map((employee) =>
          employee.id === editingId
            ? {
                ...employee,
                ...formData,
              }
            : employee
        )
      );

      setEditingId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
      };

      setEmployees([...employees, newEmployee]);
    }

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      position: "",
    });
  };

  // Edit employee
  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete employee
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees(
        employees.filter((employee) => employee.id !== id)
      );
    }
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingId(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      position: "",
    });
  };

  // Get unique departments
  const departments = [
    "All",
    ...new Set(
      employees
        .map((employee) => employee.department)
        .filter((department) => department)
    ),
  ];

  // Search + department filter
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText) ||
      employee.position.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === "All" ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div>
      <Navbar />

      <main className="dashboard">
        <h1>Employee Management</h1>

        <p className="welcome-text">
          Manage employee profiles and information.
        </p>

        {/* Add / Edit Employee */}
        <div className="employee-form-card">
          <h2>
            {editingId ? "Edit Employee" : "Add New Employee"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="position"
              placeholder="Position"
              value={formData.position}
              onChange={handleChange}
              required
            />

            <div className="action-buttons">
              <button type="submit">
                {editingId ? "Update Employee" : "Add Employee"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Search and Filter */}
        <div className="employee-tools">
          <input
            type="text"
            placeholder="🔍 Search by name, email or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={departmentFilter}
            onChange={(e) =>
              setDepartmentFilter(e.target.value)
            }
          >
            {departments.map((department) => (
              <option
                key={department}
                value={department}
              >
                {department}
              </option>
            ))}
          </select>
        </div>

        {/* Employee List */}
        <div className="employee-list">
          <h2>
            Employees ({filteredEmployees.length})
          </h2>

          {filteredEmployees.length === 0 ? (
            <p className="no-results">
              No employees found.
            </p>
          ) : (
            filteredEmployees.map((employee) => (
              <div
                className="employee-card"
                key={employee.id}
              >
                <div className="employee-info">
                  <h3>{employee.name}</h3>

                  <p>
                    <strong>Email:</strong>{" "}
                    {employee.email}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {employee.phone}
                  </p>

                  <p>
                    <strong>Department:</strong>{" "}
                    {employee.department}
                  </p>

                  <p>
                    <strong>Position:</strong>{" "}
                    {employee.position}
                  </p>
                </div>

                <div className="employee-actions">
                  <button
                    onClick={() => handleEdit(employee)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(employee.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default Employees;