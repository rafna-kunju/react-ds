import { NavLink, useNavigate } from "react-router-dom";
import { Search, Home, Film, Monitor, TrendingUp, Plus, LogOut } from "lucide-react";
import "./navbar.css";

// Navigation items with Lucide icon, text label, and route
const navItems = [
  { label: "Search", path: "/search", icon: Search },
  { label: "Home", path: "/home", icon: Home },
  { label: "Movies", path: "/movies", icon: Film },
  { label: "TV Shows", path: "/shows", icon: Monitor },
  { label: "Trending", path: "/trending", icon: TrendingUp },
  { label: "Playlist", path: "/playlist", icon: Plus },
];

function Navbar() {
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Top-right Log Out button shown across all pages */}
      <button
        type="button"
        className="logout-btn"
        onClick={() => navigate("/login")}
      >
        <LogOut size={16} />
        <span>Log Out</span>
      </button>
    </>
  );
}

export default Navbar;
