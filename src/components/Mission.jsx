import React, { useRef, useEffect } from 'react';
import './Mission.css';

const cards = [
    {
        emoji: '🎯',
        color: '#c4602a',
        title: 'Empower Individuals',
        desc: 'Our mission is to empower individuals to embrace their boldness and live authentically.',
    },
    {
        emoji: '🔬',
        color: '#4a5240',
        title: 'Years of Experience',
        desc: 'With years of experience in the field, we focus on personality development and self-improvement.',
    },
    {
        emoji: '✨',
        color: '#e8a53c',
        title: 'Holistic Approach',
        desc: 'At Bold, we take a holistic approach to help individuals embrace their boldness.',
    },
];

const Mission = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.querySelectorAll('.mission__card').forEach((card, i) => {
                            setTimeout(() => card.classList.add('mission__card--visible'), i * 150);
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="mission" ref={sectionRef}>
            <div className="container">
                <div className="mission__header">
                    <span className="mission__label">Our Mission</span>
                    <h2 className="mission__title">
                        Our mission is to provide individuals with{' '}
                        <em>valuable insights</em> into their personality
                    </h2>
                    <div className="mission__title-accent" />
                </div>

                <div className="mission__grid">
                    {cards.map((card) => (
                        <div key={card.title} className="mission__card">
                            <div className="mission__card-icon" style={{ background: card.color }}>
                                <span>{card.emoji}</span>
                            </div>
                            <div className="mission__card-img" style={{ background: `${card.color}22` }}>
                                <MissionPerson color={card.color} />
                            </div>
                            <h3 className="mission__card-title">{card.title}</h3>
                            <p className="mission__card-desc">{card.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const MissionPerson = ({ color }) => (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="60" cy="35" r="22" fill="#e8c99a" />
        <ellipse cx="60" cy="110" rx="32" ry="50" fill={color} />
        <path d="M28 85 Q28 130 35 155" stroke={color} strokeWidth="16" strokeLinecap="round" />
        <path d="M92 85 Q92 130 85 155" stroke={color} strokeWidth="16" strokeLinecap="round" />
        <circle cx="51" cy="33" r="3.5" fill="#5c4033" />
        <circle cx="69" cy="33" r="3.5" fill="#5c4033" />
        <path d="M54 44 Q60 49 66 44" stroke="#5c4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M38 22 Q40 8 60 10 Q80 8 82 22" fill="#2d1a10" />
    </svg>
);

export default Mission;
