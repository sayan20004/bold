import React from 'react';
import './Footer.css';

const footerLinks = {
    Product: ['Personality Types', 'Bold Assessment', 'Career Aptitude', 'Relationship Test', 'Resources'],
    Company: ['About Us', 'Blog', 'Careers', 'Press', 'Contact'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const Footer = () => (
    <footer className="footer">
        <div className="footer__top">
            <div className="container">
                <div className="footer__inner">
                    <div className="footer__brand">
                        <a href="#" className="footer__logo">
                            <span className="footer__logo-icon">∞</span>
                            <span>Bold</span>
                        </a>
                        <p className="footer__tagline">
                            Empowering individuals to embrace their unique personality and unleash their full potential.
                        </p>
                        <div className="footer__socials">
                            {['Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((s) => (
                                <a key={s} href="#" className="footer__social" id={`footer-social-${s.toLowerCase()}`}>{s[0]}</a>
                            ))}
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([group, links]) => (
                        <div key={group} className="footer__group">
                            <h4 className="footer__group-title">{group}</h4>
                            <ul className="footer__links">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="footer__link">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="footer__bottom">
            <div className="container">
                <div className="footer__bottom-inner">
                    <p className="footer__copy">© 2024 Bold. All rights reserved.</p>
                    <div className="footer__bottom-logo">
                        <span className="footer__logo-icon">∞</span>
                        <span>Bold</span>
                    </div>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
