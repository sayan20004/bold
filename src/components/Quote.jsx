import React, { useRef, useEffect } from 'react';
import './Quote.css';

const Quote = () => {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('quote--visible'); },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="quote" ref={ref}>
            <div className="container">
                <div className="quote__inner">
                    <div className="quote__person">
                        <div className="quote__avatar">
                            <svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="40" cy="28" r="20" fill="#e8c99a" />
                                <ellipse cx="40" cy="80" rx="28" ry="35" fill="#7d9b6b" />
                                <circle cx="32" cy="26" r="3.5" fill="#5c4033" />
                                <circle cx="48" cy="26" r="3.5" fill="#5c4033" />
                                <path d="M34 36 Q40 42 46 36" stroke="#5c4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                <path d="M20 18 Q22 4 40 6 Q58 4 60 18" fill="#2d1a10" />
                            </svg>
                        </div>
                        <div className="quote__author-info">
                            <p className="quote__author-name">Grace, our CEO</p>
                            <p className="quote__author-role">Founder & Chief Personality Officer</p>
                        </div>
                    </div>

                    <div className="quote__text-side">
                        <div className="quote__mark">"</div>
                        <blockquote className="quote__text">
                            Welcome to Bold, where we believe in the transformative power of embracing your
                            uniqueness and living fearlessly.
                        </blockquote>
                        <div className="quote__line" />
                        <p className="quote__footnote">
                            Our framework is built on decades of personality research combined with
                            modern neuroscience to help you discover your authentic self.
                        </p>
                    </div>
                </div>
            </div>

            {/* Floating dots decoration */}
            <div className="quote__dots">
                {[...Array(12)].map((_, i) => (
                    <span key={i} className="quote__dot" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
            </div>
        </section>
    );
};

export default Quote;
