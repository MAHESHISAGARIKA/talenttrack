import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const dashboardPath =
    user?.role === "student"
      ? "/student/dashboard"
      : user?.role === "company"
      ? "/company/dashboard"
      : user?.role === "admin"
      ? "/admin/dashboard"
      : "/";

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        TalentTrack
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/internships">Internships</Link>

        {isAuthenticated && <Link to={dashboardPath}>Dashboard</Link>}

        {!isAuthenticated ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-button">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="user-badge">{user?.role}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;