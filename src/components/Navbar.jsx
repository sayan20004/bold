import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = ['Home', 'Personality Types', 'Tests', 'Resources'];

    return (
        <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__inner container">
                <a href="#" className="navbar__logo">
                    <span className="navbar__logo-icon">∞</span>
                    <span className="navbar__logo-text">Bold</span>
                </a>
                <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link}>
                            <a href="#" className="navbar__link">{link}</a>
                        </li>
                    ))}
                </ul>
                <div className="navbar__actions">
                    <button className="navbar__btn navbar__btn--ghost" id="nav-login">Log in</button>
                    <button className="navbar__btn navbar__btn--primary" id="nav-signup">Get Started</button>
                </div>
                <button
                    className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--active' : ''}`}
                    id="nav-hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
