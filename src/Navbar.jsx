
import { Link, NavLink } from "react-router";

function Navbar({ theme, onToggleTheme }) {
  return (

    <header className="site-header">

      <div className="navbar">

        <Link to="/" className="brand">
          WeatherNow
        </Link>

        <nav aria-label="Main navigation">

          <ul className="nav-links">

            <li>

              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Home
              </NavLink>

            </li>

            <li>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                About
              </NavLink>

            </li>

            <li>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Contact
              </NavLink>

            </li>

          </ul>

        </nav>

        {/* Dark and Light Theme Toggle */}

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          aria-pressed={theme === "dark"}
        >

          <span className="theme-icon" aria-hidden="true">
            {theme === "light" ? "☾" : "☀"}
          </span>

          <span>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </span>

        </button>

      </div>

    </header>

  );

}

export default Navbar;
