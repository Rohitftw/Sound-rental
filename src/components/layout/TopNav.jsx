// src/components/layout/Navbar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        {/* 1. Logo */}
        <div className={styles.logo}>
          <NavLink to="/">SoundBox.</NavLink>
        </div>

        {/* 2. Desktop Links (Centered) */}
        <div className={styles.desktopLinks}>
          <NavLink to="/equipment" className={({ isActive }) => (isActive ? styles.activeLink : "")}>
            Equipment
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.activeLink : "")}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? styles.activeLink : "")}>
            Contact
          </NavLink>
        </div>

        {/* 3. Actions (Right) */}
        <div className={styles.actions}>
          <button className={styles.cartBtn} aria-label="Cart">
            <ShoppingBag strokeWidth={1.5} size={22} />
            <span className={styles.badge}>0</span>
          </button>

          {/* Mobile Hamburger Only */}
          <button className={styles.mobileToggle} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
