import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo HR account
    if (
      email === "hr@gmail.com" &&
      password === "123456"
    ) {
      localStorage.setItem("userRole", "hr");
      navigate("/hr-dashboard");
      return;
    }

    // Demo employee account
    if (
      email === "employee@gmail.com" &&
      password === "123456"
    ) {
      localStorage.setItem("userRole", "employee");
      navigate("/employee-dashboard");
      return;
    }

    // Registered users
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (user) {
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userName", user.name);
      localStorage.setItem("userEmail", user.email);

      navigate("/employee-dashboard");
      return;
    }

    alert("Invalid email or password");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h1>HR Portal</h1>

        <p>Login to your account</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/signup">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;