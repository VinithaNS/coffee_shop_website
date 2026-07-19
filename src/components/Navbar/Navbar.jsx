import { NavLink } from "react-router-dom";

import { FaCoffee, FaSearch, FaUser } from "react-icons/fa";

import "./Navbar.css";
function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <FaCoffee className="logo-icon" />

        <div>
          <h2>Brew Haven</h2>
          <span>Coffee House</span>
        </div>
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/about">About</NavLink>
          </li>

          <li>
            <NavLink to="/menu">Menu</NavLink>
          </li>

          <li>
            <NavLink to="/gallery">Gallery</NavLink>
          </li>

          <li>
            <NavLink to="/blog">Blog</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
      <div className="nav-icons">
        <FaSearch />
        <FaUser />

        <button>Order Now</button>
      </div>
    </header>
  );
}

export default Navbar;
