import React, { useRef, useEffect } from 'react';
import './Characteristics.css';

const traits = [
    { label: 'Confidence', icon: '💪', color: '#c4602a' },
    { label: 'Tenacity', icon: '🔥', color: '#4a5240' },
    { label: 'Go-Getter', icon: '🎯', color: '#e8a53c' },
    { label: 'Authenticity', icon: '✨', color: '#7d9b6b' },
    { label: 'Goal-Driven', icon: '🏆', color: '#c4602a' },
    { label: 'Risk-Taking', icon: '🌊', color: '#4a5240' },
];

const Characteristics = () => {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.querySelectorAll('.char__trait').forEach((el, i) => {
                            setTimeout(() => el.classList.add('char__trait--visible'), i * 100);
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="char" ref={ref}>
            <div className="container">
                <div className="char__inner">
                    {/* Content */}
                    <div className="char__content">
                        <span className="char__label">What Makes You Bold</span>
                        <h2 className="char__title">
                            We believe that boldness encompasses a range of distinct{' '}
                            <em>characteristics</em> that define and empower individuals
                        </h2>
                        <p className="char__sub">
                            Boldness isn't just one trait — it's a constellation of qualities that,
                            together, help you break through limitations and live authentically.
                        </p>

                        <div className="char__traits" ref={ref}>
                            {traits.map((t) => (
                                <div key={t.label} className="char__trait">
                                    <div className="char__trait-icon" style={{ background: `${t.color}18`, color: t.color }}>
                                        {t.icon}
                                    </div>
                                    <span className="char__trait-label">{t.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="char__btns">
                            <button className="char__btn char__btn--primary" id="char-cta-profile">Discover Your Profile</button>
                            <button className="char__btn char__btn--ghost" id="char-cta-learn">Learn More</button>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="char__visual">
                        <div className="char__visual-card char__visual-card--main">
                            <div className="char__visual-orb" />
                            <div className="char__visual-person">
                                <svg viewBox="0 0 200 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="100" cy="52" r="35" fill="#f0d4a0" />
                                    <ellipse cx="100" cy="190" rx="50" ry="75" fill="#e8a53c" />
                                    <path d="M50 155 Q45 220 55 290" stroke="#c98b28" strokeWidth="22" strokeLinecap="round" />
                                    <path d="M150 155 Q155 220 145 290" stroke="#c98b28" strokeWidth="22" strokeLinecap="round" />
                                    <circle cx="89" cy="48" r="4.5" fill="#5c4033" />
                                    <circle cx="111" cy="48" r="4.5" fill="#5c4033" />
                                    <path d="M92 63 Q100 70 108 63" stroke="#5c4033" strokeWidth="2" fill="none" strokeLinecap="round" />
                                    <path d="M65 36 Q68 15 100 17 Q132 15 135 36" fill="#2d1a10" />
                                    <rect x="82" y="260" width="16" height="52" rx="8" fill="#2d3b2a" />
                                    <rect x="102" y="260" width="16" height="52" rx="8" fill="#2d3b2a" />
                                    {/* Arms raised */}
                                    <path d="M50 140 Q20 100 40 70" stroke="#c98b28" strokeWidth="20" strokeLinecap="round" />
                                    <path d="M150 140 Q180 100 160 70" stroke="#c98b28" strokeWidth="20" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>

                        {/* Floating trait badges */}
                        <div className="char__badge char__badge--1 animate-float">
                            <span>💡</span> Bold Thinker
                        </div>
                        <div className="char__badge char__badge--2 animate-float" style={{ animationDelay: '1.2s' }}>
                            <span>🌱</span> Growth Mindset
                        </div>

                        {/* Stats ring */}
                        <div className="char__stats-ring">
                            <svg viewBox="0 0 100 100" fill="none">
                                <circle cx="50" cy="50" r="40" stroke="rgba(232,165,60,0.2)" strokeWidth="4" />
                                <circle cx="50" cy="50" r="40" stroke="var(--color-amber)" strokeWidth="4"
                                    strokeDasharray="200 52" strokeLinecap="round"
                                    transform="rotate(-90 50 50)" />
                                <text x="50" y="48" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--color-dark)">79%</text>
                                <text x="50" y="60" textAnchor="middle" fontSize="8" fill="#888">Bold Score</text>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Characteristics;
