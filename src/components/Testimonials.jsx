import React, { useRef, useEffect, useState } from 'react';
import './Testimonials.css';

const testimonials = [
    {
        quote: '"Bold helped me recognize my strengths and step outside my comfort zone. I\'m now living a more fulfilling and adventurous life."',
        name: 'Amber Augustin',
        role: 'Adventurer',
        color: '#c4602a',
    },
    {
        quote: '"The personality assessment was eye-opening. I finally understand why I react the way I do and how to channel my energy better."',
        name: 'Marcus Chen',
        role: 'Entrepreneur',
        color: '#4a5240',
    },
    {
        quote: '"I was skeptical at first, but Bold\'s framework changed how I approach relationships and leadership. Absolutely transformative."',
        name: 'Sofia Rivera',
        role: 'Life Coach',
        color: '#e8a53c',
    },
];

const Testimonials = () => {
    const [active, setActive] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % testimonials.length);
        }, 4500);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('testi--visible'); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const t = testimonials[active];

    return (
        <section className="testi" ref={ref}>
            <div className="testi__bg" />
            <div className="testi__stars">
                {[...Array(30)].map((_, i) => (
                    <span key={i} className="testi__star"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 4}s`,
                            width: `${Math.random() * 3 + 1}px`,
                            height: `${Math.random() * 3 + 1}px`,
                        }}
                    />
                ))}
            </div>

            <div className="container">
                <div className="testi__inner">
                    <div className="testi__quote-area">
                        <div className="testi__mark">"</div>
                        <blockquote key={active} className="testi__quote">
                            {t.quote}
                        </blockquote>

                        <div className="testi__author">
                            <div className="testi__avatar" style={{ background: t.color }}>
                                <svg viewBox="0 0 60 80" fill="none">
                                    <circle cx="30" cy="22" r="15" fill="#e8c99a" />
                                    <ellipse cx="30" cy="62" rx="20" ry="28" fill="rgba(255,255,255,0.3)" />
                                    <circle cx="24" cy="20" r="2.5" fill="#5c4033" />
                                    <circle cx="36" cy="20" r="2.5" fill="#5c4033" />
                                    <path d="M26 28 Q30 32 34 28" stroke="#5c4033" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                                </svg>
                            </div>
                            <div>
                                <p className="testi__author-name">{t.name}</p>
                                <p className="testi__author-role">{t.role}</p>
                            </div>
                        </div>

                        <div className="testi__dots">
                            {testimonials.map((_, i) => (
                                <button key={i}
                                    className={`testi__dot-btn ${i === active ? 'testi__dot-btn--active' : ''}`}
                                    onClick={() => setActive(i)}
                                    id={`testi-dot-${i}`}
                                    aria-label={`Testimonial ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
