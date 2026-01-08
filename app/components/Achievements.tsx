'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Achievement {
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    type: 'award' | 'certification' | 'validation';
}

const achievements: Achievement[] = [
    {
        icon: '🥈',
        title: '2nd Place - Research Competition',
        subtitle: 'Techno Udbhav 2025',
        description: 'Inter-college technical fest research paper competition for OptiXon: Health-Tech Integration in Eyewear. Competed against 20+ teams.',
        type: 'award',
    },
    {
        icon: '📜',
        title: 'Generative AI with ML',
        subtitle: 'RemarkSkill & IIT Hyderabad',
        description: 'Intensive summer training program covering GenAI, RAG architecture, and ML systems. Recognized for technical soundness.',
        type: 'certification',
    },
    {
        icon: '🔐',
        title: 'Ethical Hacking Workshop',
        subtitle: 'IIT Hyderabad',
        description: 'Completed hands-on ethical hacking workshop covering security fundamentals and penetration testing principles.',
        type: 'certification',
    },
    {
        icon: '📊',
        title: 'Data Science Workshop',
        subtitle: 'IIT Hyderabad',
        description: 'Participated in data science workshop. OptiXon research validated by technical experts. Received circuit design guidance.',
        type: 'validation',
    },
    {
        icon: '🎯',
        title: 'Hackathon Coordinator',
        subtitle: 'Techno Udbhav 2025',
        description: 'Managed logistics, judging criteria, and technical infrastructure for 100+ participant hackathon and multiple competitions.',
        type: 'award',
    },
];

export default function Achievements() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'award': return '#FFDD44';
            case 'certification': return '#61DE2A';
            case 'validation': return '#4ECDC4';
            default: return '#61DE2A';
        }
    };

    return (
        <section id="achievements" className="py-32 relative" ref={ref}>
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
            // Quantifiable Benchmarks
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                        Achievements & <span className="gradient-text">Recognition</span>
                    </h2>
                </motion.div>

                {/* Achievements Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] hover:border-[var(--accent-primary)]/30 transition-all duration-300 relative overflow-hidden group"
                            style={{ borderRadius: '24px', padding: '32px' }}
                        >
                            {/* Type Badge */}
                            <span
                                className="absolute top-6 right-6 px-3 py-1.5 text-xs uppercase tracking-wider font-medium"
                                style={{
                                    color: getTypeColor(achievement.type),
                                    backgroundColor: `${getTypeColor(achievement.type)}15`,
                                    borderRadius: '8px'
                                }}
                            >
                                {achievement.type}
                            </span>

                            {/* Icon */}
                            <div className="text-5xl mb-6">
                                {achievement.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 pr-20">
                                {achievement.title}
                            </h3>
                            <p className="text-sm text-[var(--accent-primary)] mb-4">
                                {achievement.subtitle}
                            </p>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                {achievement.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.6 }}
                    style={{ marginTop: '80px', display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', maxWidth: '1000px', margin: '80px auto 0 auto', padding: '0 16px' }}
                >
                    {[
                        { value: '3+', label: 'IIT Certifications' },
                        { value: '20+', label: 'Projects Built' },
                        { value: 'Top 25%', label: 'Class Rank' },
                        { value: '1+', label: 'Research Award' },
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            className="text-center bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)]"
                            style={{ borderRadius: '20px', padding: '32px 20px' }}
                        >
                            <p className="text-2xl md:text-3xl font-bold gradient-text mb-3">{stat.value}</p>
                            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
