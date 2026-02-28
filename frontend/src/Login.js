import React, { useState } from "react";
import API from "./api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  // ✅ ADD THIS FUNCTION
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/login", form);

    localStorage.setItem("token", res.data.token);

    // ✅ ADD THIS
    localStorage.setItem("user", JSON.stringify(res.data.user));

    navigate("/dashboard");

  } catch (error) {
    alert(error.response?.data?.message || "Login failed");
  }
};

  return (
  <div className="container d-flex justify-content-center align-items-center vh-100">
    <div className="card shadow p-4" style={{ width: "400px" }}>
      <h3 className="text-center mb-4">Expense Tracker Login</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3" style={{ position: "relative" }}>
  <label className="form-label">Password</label>

  <input
    type={showPassword ? "text" : "password"}
    name="password"
    className="form-control"
    value={form.password}   // ✅ FIXED
    onChange={handleChange}
    required
  />
  

  <span
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: "absolute",
      right: "10px",
      top: "38px",
      cursor: "pointer",
      fontSize: "14px",
      color: "#007bff"
    }}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
</div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>

      <p className="text-center mt-3">
        Don’t have an account?{" "}
        <Link to="/register" className="text-decoration-none">
          Register
        </Link>
      </p>
    </div>
  </div>
);
}

export default Login;