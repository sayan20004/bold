import React, { useState, useRef, useEffect } from 'react';
import './PersonalityTypes.css';

const types = [
    { id: 'visionary', name: 'Visionary', emoji: '🌟', color: '#c4602a', desc: 'Strategic thinkers who see the big picture and inspire others with their vision.' },
    { id: 'connector', name: 'Connector', emoji: '🤝', color: '#4a5240', desc: 'Natural relationship builders who thrive on meaningful connections and collaboration.' },
    { id: 'pioneer', name: 'Pioneer', emoji: '🚀', color: '#e8a53c', desc: 'Bold innovators who challenge the status quo and forge new paths fearlessly.' },
    { id: 'guardian', name: 'Guardian', emoji: '🛡️', color: '#7d9b6b', desc: 'Steady protectors who provide stability, structure, and reliable support.' },
];

const tests = [
    { name: 'Bold Personality Test', tag: 'POPULAR', color: '#c4602a' },
    { name: 'Relationship Compatibility', tag: 'NEW', color: '#4a5240' },
    { name: 'Career Aptitude Test', tag: '', color: '#e8a53c' },
    { name: 'Leadership Style Quiz', tag: '', color: '#7d9b6b' },
];

const PersonalityTypes = () => {
    const [active, setActive] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('ptypes--visible'); },
            { threshold: 0.15 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="ptypes" ref={ref}>
            <div className="ptypes__bg" />
            <div className="container">
                <div className="ptypes__inner">
                    {/* Left: Illustration */}
                    <div className="ptypes__visual">
                        <div className="ptypes__scene">
                            <div className="ptypes__scene-circle animate-float" />
                            <div className="ptypes__scene-art">
                                <svg viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Two people talking illustration */}
                                    <circle cx="85" cy="70" r="32" fill="#e8c99a" />
                                    <ellipse cx="85" cy="170" rx="38" ry="60" fill="#4a5240" />
                                    <circle cx="75" cy="65" r="4" fill="#5c4033" />
                                    <circle cx="95" cy="65" r="4" fill="#5c4033" />
                                    <path d="M78 80 Q85 87 92 80" stroke="#5c4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                    <path d="M53 52 Q55 34 85 36 Q115 34 117 52" fill="#2d1a10" />

                                    <circle cx="215" cy="90" r="30" fill="#f0d4a0" />
                                    <ellipse cx="215" cy="185" rx="35" ry="55" fill="#c4602a" />
                                    <circle cx="206" cy="86" r="3.5" fill="#5c4033" />
                                    <circle cx="224" cy="86" r="3.5" fill="#5c4033" />
                                    <path d="M208 100 Q215 106 222 100" stroke="#5c4033" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                    <path d="M185 74 Q188 58 215 60 Q242 58 245 74" fill="#3d2b1f" />

                                    {/* Connecting swirl */}
                                    <path d="M110 100 Q150 60 190 100" stroke="rgba(232,165,60,0.5)" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="8 4" />

                                    {/* C letter decoration */}
                                    <text x="240" y="50" fontSize="60" fontWeight="900" fill="rgba(196,96,42,0.15)" fontFamily="serif">C</text>

                                    {/* Ground dots */}
                                    <ellipse cx="150" cy="310" rx="120" ry="20" fill="rgba(74,82,64,0.1)" />

                                    {/* Legs person 1 */}
                                    <rect x="68" y="225" width="14" height="60" rx="7" fill="#2d3b2a" />
                                    <rect x="88" y="225" width="14" height="60" rx="7" fill="#2d3b2a" />

                                    {/* Legs person 2 */}
                                    <rect x="200" y="235" width="14" height="55" rx="7" fill="#3d2b1f" />
                                    <rect x="219" y="235" width="14" height="55" rx="7" fill="#3d2b1f" />
                                </svg>
                            </div>
                        </div>

                        {/* Info card */}
                        <div className="ptypes__info-card">
                            <p className="ptypes__info-label">Choose Your Personality Test</p>
                            <ul className="ptypes__test-list">
                                {tests.map((t, i) => (
                                    <li key={t.name} className={`ptypes__test-item ${i === active ? 'ptypes__test-item--active' : ''}`}
                                        onClick={() => setActive(i)}>
                                        <span className="ptypes__test-dot" style={{ background: t.color }} />
                                        <span className="ptypes__test-name">{t.name}</span>
                                        {t.tag && <span className="ptypes__test-tag" style={{ background: t.color }}>{t.tag}</span>}
                                    </li>
                                ))}
                            </ul>
                            <button className="ptypes__info-btn" id="personality-take-test">Take Test →</button>
                        </div>
                    </div>

                    {/* Right: Types */}
                    <div className="ptypes__content">
                        <span className="ptypes__label">Personality Types</span>
                        <h2 className="ptypes__title">
                            Discover the <em>16 unique</em> personality archetypes
                        </h2>
                        <p className="ptypes__sub">
                            Each personality type has distinct traits, strengths, and growth areas.
                            Find yours and unlock your full potential.
                        </p>

                        <div className="ptypes__grid">
                            {types.map((type, i) => (
                                <div key={type.id}
                                    className={`ptypes__type-card ${active === i ? 'ptypes__type-card--active' : ''}`}
                                    onClick={() => setActive(i)}
                                    id={`type-${type.id}`}>
                                    <div className="ptypes__type-icon" style={{ background: `${type.color}22`, color: type.color }}>
                                        {type.emoji}
                                    </div>
                                    <div>
                                        <p className="ptypes__type-name">{type.name}</p>
                                        <p className="ptypes__type-desc">{type.desc}</p>
                                    </div>
                                    <div className="ptypes__type-arrow" style={{ color: type.color }}>→</div>
                                </div>
                            ))}
                        </div>

                        <button className="ptypes__cta" id="personality-explore-all">
                            Explore All Types
                            <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PersonalityTypes;
