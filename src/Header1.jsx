import { NavLink } from "react-router-dom";
import "./App.css";
function Header() {

    return (
        <div>
            <nav className="navbar">
                <ul>
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                    <li><NavLink to="/krishna">Krishna</NavLink></li>
                    <li><NavLink to="/webpage">Webpage</NavLink></li>
                    <li><NavLink to="/counterapp">Counterapp</NavLink></li>

                    <li>
                        <NavLink to="/button">
                            <button className="nav-btn">Button</button>
                        </NavLink>
                    </li>
                    <li><NavLink to="/profile">Profile</NavLink></li>
                    <li><NavLink to="/square">Square</NavLink></li>
                </ul>
            </nav>
        </div>
    )
}

export default Header; 