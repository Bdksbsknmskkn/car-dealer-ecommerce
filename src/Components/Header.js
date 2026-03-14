import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow sticky-top">
      <div className="container">

        {/* Logo */}

        <Link className="navbar-brand fw-bold text-warning" to="/">
        CarDealer
        </Link>

        {/* Mobile Toggle Button */}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/inventory">Inventory</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

          </ul>

          {/* Search Bar */}

          <form className="d-flex me-3">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search cars..."
            />
            <button className="btn btn-warning">
              Search
            </button>
          </form>

          {/* Login Button */}

          <button className="btn btn-outline-light">
            Login
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Header;