import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const closeMenu = () => {
    const el = document.getElementById("mainNav");
    if (el && el.classList.contains("show")) {
      el.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sar-navbar fixed-top">
      <div className="container">
        <Link className="navbar-brand brand-font" to="/">
          SAR <span className="text-gold">Test</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {links.map((l) => (
              <li className="nav-item" key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    "nav-link" + (isActive ? " active" : "")
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <Link to="/contact" onClick={closeMenu} className="btn btn-gold">
                Book a Table
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
