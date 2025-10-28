import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import innojsLogo from "../../assets/favicon-logo.png";
import styles from "./Nav.module.css"; // ✅ import module.css

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: "Tutorials", path: "/tutorials" },
    { name: "Exercises", path: "/exercises" },
    { name: "Services", path: "/services" },
    { name: "For Teachers", path: "/teachers" },
    { name: "Upgrade", path: "/upgrade" },
    { name: "Get Certified", path: "/certified" },
    { name: "Theme", path: "/theme" },
  ];

  return (
    <nav className={styles.navbar}>
      {/* Left: Logo */}
      <div>
        <Link to="/">
          <img src={innojsLogo} alt="Logo" className={styles.logo} />
        </Link>
      </div>

      {/* Middle: Search bar */}
      <div className={styles.navbarMiddle}>
        <div className={styles.searchBox}>
          <FiSearch className={styles.searchIcon} />
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      {/* Right: Nav links */}
      <div
        className={`${styles.navbarRight} ${
          isMobileMenuOpen ? styles.open : ""
        }`}
      >
        {navLinks.map((link, index) => (
          <Link key={index} to={link.path} className={styles.navLink}>
            {link.name}
          </Link>
        ))}
      </div>

      {/* Hamburger for mobile */}
      <button className={styles.hamburger} onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? "✖" : "☰"}
      </button>
    </nav>
  );
};

export default Nav;