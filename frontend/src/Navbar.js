import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">

        {/* LEFT SIDE → Brand */}
        <Link className="navbar-brand fw-bold" to="/dashboard">
          Expense Tracker
        </Link>

        {/* RIGHT SIDE */}
        <div className="ms-auto d-flex align-items-center">

          {/* Only show if user exists */}
          {user && (
            <>
              <span className="text-white me-3">
                Hello, {user.name}
              </span>

              <Link
                to="/dashboard"
                className="btn btn-outline-light btn-sm me-2"
              >
                Dashboard
              </Link>

              <Link
                to="/profile"
                className="btn btn-outline-light btn-sm me-2"
              >
                Profile
              </Link>

              <button
                className="btn btn-danger btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;