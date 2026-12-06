import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import HRDashboard from "./pages/HRDashboard.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import Employees from "./pages/Employees.jsx";
import LeaveManagement from "./pages/LeaveManagement.jsx";
import EmployeeProfile from "./pages/EmployeeProfile.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />


        {/* HR Dashboard */}

        <Route
          path="/hr-dashboard"
          element={
            <ProtectedRoute allowedRole="hr">
              <HRDashboard />
            </ProtectedRoute>
          }
        />


        {/* Employee Dashboard */}

        <Route
          path="/employee-dashboard"
          element={
            <ProtectedRoute allowedRole="employee">
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />


        {/* Employee Management - HR Only */}

        <Route
          path="/employees"
          element={
            <ProtectedRoute allowedRole="hr">
              <Employees />
            </ProtectedRoute>
          }
        />


        {/* Leave Management */}

        <Route
          path="/leave-management"
          element={
            <ProtectedRoute>
              <LeaveManagement />
            </ProtectedRoute>
          }
        />

        <Route
  path="/employee-profile"
  element={
    <ProtectedRoute allowedRole="employee">
      <EmployeeProfile />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;