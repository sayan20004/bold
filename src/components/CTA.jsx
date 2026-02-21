import React, { useRef, useEffect } from 'react';
import './CTA.css';

const CTA = () => {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('cta--visible'); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="cta" ref={ref}>
            <div className="cta__orb cta__orb--1" />
            <div className="cta__orb cta__orb--2" />

            <div className="container">
                <div className="cta__inner">
                    <div className="cta__text">
                        <h2 className="cta__title">
                            Are you ready to uncover your boldness and embrace your{' '}
                            <em>true potential?</em>
                        </h2>
                        <p className="cta__sub">
                            Join over 50,000 individuals who have discovered their personality type and
                            transformed how they work, love, and live.
                        </p>
                        <div className="cta__actions">
                            <button className="cta__btn cta__btn--primary" id="cta-final-start">
                                Start Your Journey
                                <span className="cta__btn-arrow">→</span>
                            </button>
                            <div className="cta__trust">
                                <div className="cta__trust-avatars">
                                    {['#c4602a', '#4a5240', '#e8a53c', '#7d9b6b'].map((c, i) => (
                                        <div key={i} className="cta__trust-avatar" style={{ background: c }}>
                                            <svg viewBox="0 0 30 40" fill="none">
                                                <circle cx="15" cy="12" r="8" fill="rgba(255,255,255,0.5)" />
                                                <ellipse cx="15" cy="34" rx="10" ry="12" fill="rgba(255,255,255,0.3)" />
                                            </svg>
                                        </div>
                                    ))}
                                </div>
                                <p className="cta__trust-text">50k+ people discovered their boldness</p>
                            </div>
                        </div>
                    </div>
                    <div className="cta__scroll-label">
                        <span>Scroll ↓</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
