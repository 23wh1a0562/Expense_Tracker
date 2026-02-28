import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import API from "./api";

const Profile = () => {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

  const [user, setUser] = useState(storedUser);
  const [name, setName] = useState(storedUser?.name || "");
  const [email, setEmail] = useState(storedUser?.email || "");
  const [loading, setLoading] = useState(false);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    if (!storedUser) {
      navigate("/login");
    }
  }, [storedUser, navigate]);
  useEffect(() => {
  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      const total = res.data.reduce(
        (sum, exp) => sum + Number(exp.amount),
        0
      );
      setTotalExpense(total);
    } catch (error) {
      console.error(error);
    }
  };

  fetchExpenses();
}, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.put(
        "http://localhost:5000/api/profile",
        { name, email },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);

      alert("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }

    setLoading(false);
  };

  if (!user) return null;

  return (
    <>
    <Navbar/>
    
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card shadow p-4" style={{ width: "400px", borderRadius: "15px" }}>
  <h3 className="text-center mb-4">👤 My Profile</h3>

  {/* ✅ ADD THIS BLOCK */}
  <div className="card bg-primary text-white text-center p-3 mb-4">
    <h6 className="mb-1">Total Expenses</h6>
    <h4>₹{totalExpense}</h4>
  </div>

  <form onSubmit={handleUpdate}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
    </>
  );
};

export default Profile;