'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface TimelineItem {
    date: string;
    title: string;
    description: string;
    type: 'education' | 'project' | 'achievement' | 'future';
    highlight?: boolean;
}

const timeline: TimelineItem[] = [
    {
        date: 'Aug 2023',
        title: 'Started BTech Journey',
        description: 'Began Computer Science Engineering (Data Science) at SVIT Hyderabad',
        type: 'education',
    },
    {
        date: '2024',
        title: 'Founded OptiXon',
        description: 'Started health-tech research, began computer vision projects, built Facial Fit AI',
        type: 'project',
        highlight: true,
    },
    {
        date: 'Feb 2025',
        title: 'Techno Udbhav 2025',
        description: '2nd Place in Research Paper Competition for OptiXon. Hackathon Coordinator role.',
        type: 'achievement',
    },
    {
        date: 'Mar-May 2025',
        title: 'Cold Email AI Agent',
        description: 'Built full-stack AI campaign platform with intelligent content generation',
        type: 'project',
    },
    {
        date: 'May 2025',
        title: 'MatchLedger AI',
        description: 'Started flagship project: AI financial reconciliation with 95% cost reduction',
        type: 'project',
        highlight: true,
    },
    {
        date: 'Jun-Jul 2025',
        title: 'IIT Hyderabad Internship',
        description: 'Completed GenAI + ML training. Built RAG Q&A Chatbot. Validated OptiXon approach.',
        type: 'achievement',
        highlight: true,
    },
    {
        date: '2026',
        title: 'DebugAI Development',
        description: 'Next major project: Autonomous debugging engine for AI-generated code',
        type: 'future',
        highlight: true,
    },
    {
        date: 'Aug 2027',
        title: 'Expected Graduation',
        description: 'BTech CS (Data Science) completion. Ready for research/industry role.',
        type: 'future',
    },
];

export default function Timeline() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'education': return '#4ECDC4';
            case 'project': return '#61DE2A';
            case 'achievement': return '#FFDD44';
            case 'future': return '#A47864';
            default: return '#61DE2A';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'education': return '🎓';
            case 'project': return '🚀';
            case 'achievement': return '🏆';
            case 'future': return '🔮';
            default: return '📌';
        }
    };

    return (
        <section id="timeline" className="py-32 relative" ref={ref}>
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
            // The Journey
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                        My <span className="gradient-text">Timeline</span>
                    </h2>
                </motion.div>

                {/* Vertical Timeline */}
                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-primary)]/50 to-[var(--accent-secondary)]" />

                    {/* Timeline Items */}
                    <div className="space-y-12">
                        {timeline.map((item, index) => {
                            const isLeft = index % 2 === 0;
                            const color = getTypeColor(item.type);

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -50 : 50 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Content Card */}
                                    <div className={`w-full md:w-[calc(50%-40px)] ${isLeft ? 'md:pr-0 pl-20 md:pl-0' : 'pl-20 md:pl-0'}`}>
                                        <motion.div
                                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] hover:border-[var(--accent-primary)]/30 transition-all duration-300 group"
                                            style={{ borderRadius: '24px', padding: '28px' }}
                                            whileHover={{ y: -5, scale: 1.02 }}
                                        >
                                            {/* Date Badge */}
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className="text-2xl">{getTypeIcon(item.type)}</span>
                                                <span
                                                    className="px-4 py-1.5 text-sm font-semibold"
                                                    style={{
                                                        color: color,
                                                        backgroundColor: `${color}15`,
                                                        border: `1px solid ${color}30`,
                                                        borderRadius: '12px'
                                                    }}
                                                >
                                                    {item.date}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h4 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
                                                {item.title}
                                            </h4>

                                            {/* Description */}
                                            <p className="text-[var(--text-secondary)] leading-relaxed">
                                                {item.description}
                                            </p>

                                            {/* Type Label */}
                                            <div className="mt-4 pt-4 border-t border-[var(--bg-tertiary)]">
                                                <span
                                                    className="text-xs uppercase tracking-wider font-medium"
                                                    style={{ color }}
                                                >
                                                    {item.type}
                                                </span>
                                            </div>

                                            {/* Highlight Glow */}
                                            {item.highlight && (
                                                <div
                                                    className="absolute -inset-[1px] opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${color}30, transparent)`,
                                                        borderRadius: '24px'
                                                    }}
                                                />
                                            )}
                                        </motion.div>
                                    </div>

                                    {/* Center Node */}
                                    <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                                        <motion.div
                                            className={`w-4 h-4 rounded-full border-4 bg-[var(--bg-primary)] ${item.highlight ? 'w-6 h-6' : ''}`}
                                            style={{ borderColor: color }}
                                            whileHover={{ scale: 1.5 }}
                                            animate={item.highlight ? {
                                                boxShadow: [`0 0 0px ${color}`, `0 0 20px ${color}`, `0 0 0px ${color}`]
                                            } : {}}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                        />
                                    </div>

                                    {/* Connecting Line to Node - Mobile */}
                                    <div
                                        className="absolute left-8 w-12 h-0.5 md:hidden"
                                        style={{ backgroundColor: `${color}50` }}
                                    />
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* End Node */}
                    <motion.div
                        className="absolute left-8 md:left-1/2 -bottom-4 transform -translate-x-1/2"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: timeline.length * 0.1 + 0.3 }}
                    >
                        <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-[var(--bg-primary)]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
