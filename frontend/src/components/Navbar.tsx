import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout } = useAuth();

  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">Sales CRM</p>
        <h1>Lead Management</h1>
      </div>

      <nav className="navbar__links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/leads">Leads</Link>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
