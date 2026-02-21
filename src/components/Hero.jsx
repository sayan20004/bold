import React, { useEffect, useRef } from 'react';
import './Hero.css';

const stats = [
    { value: '216+', label: 'Personality Insights' },
    { value: '98%', label: 'Satisfaction Rate' },
];

const tags = ['Bold', 'Authentic', 'Self-Aware', 'Confident'];

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('hero--visible');
                    }
                });
            },
            { threshold: 0.1 }
        );
        if (heroRef.current) observer.observe(heroRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            {/* Decorative orbs */}
            <div className="hero__orb hero__orb--1" />
            <div className="hero__orb hero__orb--2" />
            <div className="hero__orb hero__orb--3" />

            <div className="hero__inner container">
                <div className="hero__content">
                    <div className="hero__badge">
                        <span className="hero__badge-dot" />
                        Personality Intelligence Platform
                    </div>

                    <h1 className="hero__headline">
                        Where we empower you to embrace your unique
                        <span className="hero__headline-icon"> ∞ </span>
                        personality and unleash your full potential
                    </h1>

                    <p className="hero__sub">
                        Discover who you truly are through science-backed personality assessments.
                        Embrace your boldness and live authentically.
                    </p>

                    <div className="hero__tags">
                        {tags.map((tag) => (
                            <span key={tag} className="hero__tag">{tag}</span>
                        ))}
                    </div>

                    <div className="hero__cta">
                        <button className="hero__btn hero__btn--primary" id="hero-cta-start">
                            Take the Free Test
                            <span className="hero__btn-arrow">→</span>
                        </button>
                        <button className="hero__btn hero__btn--ghost" id="hero-cta-learn">
                            Learn More
                        </button>
                    </div>

                    <div className="hero__stats">
                        {stats.map((s) => (
                            <div key={s.value} className="hero__stat">
                                <span className="hero__stat-value">{s.value}</span>
                                <span className="hero__stat-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero__visual">
                    <div className="hero__illustration">
                        <div className="hero__circle hero__circle--1 animate-float" />
                        <div className="hero__circle hero__circle--2" />
                        <div className="hero__circle hero__circle--3 animate-float" style={{ animationDelay: '1s' }} />

                        {/* Personality card floating */}
                        <div className="hero__card hero__card--1 animate-float" style={{ animationDelay: '0.5s' }}>
                            <div className="hero__card-icon">🌟</div>
                            <div>
                                <p className="hero__card-title">Visionary</p>
                                <p className="hero__card-sub">Your type</p>
                            </div>
                        </div>

                        <div className="hero__card hero__card--2 animate-float" style={{ animationDelay: '1.5s' }}>
                            <div className="hero__card-icon">🧠</div>
                            <div>
                                <p className="hero__card-title">98% match</p>
                                <p className="hero__card-sub">Accuracy</p>
                            </div>
                        </div>

                        {/* Large person illustration placeholder */}
                        <div className="hero__person">
                            <div className="hero__person-silhouette">
                                <svg viewBox="0 0 200 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Person body */}
                                    <circle cx="100" cy="55" r="38" fill="#e8c99a" />
                                    <ellipse cx="100" cy="200" rx="55" ry="80" fill="#c4602a" />
                                    <ellipse cx="65" cy="180" rx="20" ry="60" fill="#a0522d" transform="rotate(-10 65 180)" />
                                    <ellipse cx="135" cy="180" rx="20" ry="60" fill="#a0522d" transform="rotate(10 135 180)" />
                                    {/* Face details */}
                                    <circle cx="86" cy="50" r="5" fill="#5c4033" />
                                    <circle cx="114" cy="50" r="5" fill="#5c4033" />
                                    <path d="M90 68 Q100 75 110 68" stroke="#5c4033" strokeWidth="2" fill="none" strokeLinecap="round" />
                                    {/* Hair */}
                                    <path d="M62 42 Q65 15 100 18 Q135 15 138 42" fill="#2d1a10" />
                                    <path d="M62 42 Q58 30 70 20" fill="#2d1a10" />
                                    {/* Legs */}
                                    <rect x="78" y="270" width="18" height="45" rx="9" fill="#3d2b1f" />
                                    <rect x="104" y="270" width="18" height="45" rx="9" fill="#3d2b1f" />
                                </svg>
                            </div>
                        </div>

                        {/* Decorative shapes */}
                        <div className="hero__shape hero__shape--c">C</div>
                        <div className="hero__dots">
                            {[...Array(9)].map((_, i) => (
                                <span key={i} className="hero__dot" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Marquee strip */}
            <div className="hero__marquee">
                <div className="hero__marquee-inner">
                    {[...Array(2)].map((_, idx) => (
                        <span key={idx} className="hero__marquee-track">
                            {['Personality Types', 'Self Discovery', 'Bold Assessment', 'Life Purpose', 'Relationship Test', 'Career Aptitude', 'Confidence Builder', 'Authentic Living'].map((item) => (
                                <span key={item} className="hero__marquee-item">
                                    <span className="hero__marquee-dot">◆</span> {item}
                                </span>
                            ))}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
