import React, { useState } from "react";
import API from "./api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/register", form);

      alert(res.data.message);

      // ✅ Redirect to Login page after successful registration
      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
  <div className="container d-flex justify-content-center align-items-center vh-100">
    <div className="card shadow p-4" style={{ width: "400px" }}>
      <h3 className="text-center mb-4">Create Account</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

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

        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
      </form>

      <p className="text-center mt-3">
        Already have an account?{" "}
        <Link to="/" className="text-decoration-none">
          Login
        </Link>
      </p>
    </div>
  </div>
);
}

export default Register;