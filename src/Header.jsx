import { NavLink } from "react-router-dom";
import "./App.css";
function Header() {

  return (
    <div>
      <nav className="navbar">
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about us">About us</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/industries">Industries</NavLink></li>
          <li>
            <NavLink to="/contact us">
              <button className="nav-btn">Contact us</button>
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Header; 