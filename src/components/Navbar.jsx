
import { useState } from "react";
import { MapPin, Menu, X, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user, loading } = useAuth();

    const profilePath = user ? "/dashboard" : "/login";

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="nav-container">

                <Link to="/" className="logo" onClick={closeMenu}>
                    <MapPin size={32} strokeWidth={3} />
                    <div>
                        <h3>Campus</h3>
                        <h3>Lost & Found</h3>
                    </div>
                </Link>

                <div className={`nav-links ${menuOpen ? "active" : ""}`}>

                    <Link to="/" onClick={closeMenu}>
                        Home
                    </Link>

                    <Link to="/browse" onClick={closeMenu}>
                        Browse
                    </Link>

                    <Link to="/returned-items" onClick={closeMenu}>
                        Returned Items
                    </Link>

                    <Link to="/report" onClick={closeMenu}>
                        Report
                    </Link>

                    <Link to="/about" onClick={closeMenu}>About</Link>

                    <Link to="/contact" onClick={closeMenu}>Contact</Link>

                </div>

                <Link
                    to={loading ? "#" : profilePath}
                    className="profile-button"
                    aria-label="Profile"
                    onClick={(e) => {
                        if (loading) e.preventDefault();
                    }}
                >
                    <UserCircle size={25} />
                </Link>

                <button
                    className="menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>
        </nav>
    );
}

export default Navbar;
