'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <section id="about" className="min-h-screen flex items-center py-16 relative" ref={ref}>
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Section Header */}
                    <motion.div variants={itemVariants} style={{ marginBottom: '48px', textAlign: 'center' }}>
                        <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
              // The Core Intent
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                            Who <span className="gradient-text">I Am</span>
                        </h2>
                    </motion.div>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Text Content */}
                        <motion.div variants={itemVariants} className="space-y-8">
                            <p className="text-xl text-[var(--text-primary)] leading-relaxed">
                                I'm a <span className="text-[var(--accent-primary)] font-semibold">third-year BTech Computer Science</span> student
                                at Swami Vivekananda Institute of Technology, Hyderabad, specializing in Data Science.
                            </p>

                            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                                My approach is different: I don't chase trends or build AI for the sake of buzzwords.
                                Every project starts with a <span className="text-[var(--text-primary)]">real problem</span>—financial reconciliation
                                costing businesses millions, health monitoring requiring multiple devices, debugging nightmares
                                caused by AI-generated code.
                            </p>

                            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                                I think like a researcher, build like an engineer. When I built MatchLedger AI, I didn't just
                                use OpenAI APIs—I achieved a <span className="text-[var(--accent-primary)]">95% cost reduction</span> through
                                intelligent caching and batch processing. That's the difference between a demo and a production system.
                            </p>

                            {/* Philosophy Quote */}
                            <motion.div
                                className="bg-[var(--bg-secondary)] border-l-4 border-[var(--accent-primary)]"
                                style={{ borderRadius: '0 20px 20px 0', padding: '24px 28px' }}
                            >
                                <p className="text-[var(--text-primary)] italic text-lg">
                                    "I validate mathematical baselines before adding ML complexity. This disciplined approach prevents overengineering."
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* Stats & Info Card */}
                        <motion.div variants={itemVariants} className="space-y-8">
                            {/* Info Card */}
                            <motion.div
                                className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)]"
                                style={{ borderRadius: '24px', padding: '32px' }}
                            >
                                <h3 className="text-xl font-bold mb-8 gradient-text">Quick Facts</h3>

                                <div className="space-y-5">
                                    {[
                                        { label: 'Location', value: 'Hyderabad, India' },
                                        { label: 'Education', value: 'BTech CS (Data Science)' },
                                        { label: 'University', value: 'SVIT Hyderabad' },
                                        { label: 'Expected Grad', value: 'August 2027' },
                                        { label: 'Focus Areas', value: 'AI/ML, Full-Stack, Hardware' },
                                    ].map((item, index) => (
                                        <div key={index} className="flex justify-between items-center border-b border-[var(--bg-tertiary)] pb-4">
                                            <span className="text-[var(--text-secondary)]">{item.label}</span>
                                            <span className="text-[var(--text-primary)] font-medium">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Research Interests */}
                            <motion.div
                                className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)]"
                                style={{ borderRadius: '24px', padding: '32px', marginTop: '32px' }}
                            >
                                <h4 className="font-semibold mb-6 text-[var(--text-primary)] text-lg">Research Interests</h4>
                                <div className="flex flex-wrap gap-3">
                                    {[
                                        'Cost-Efficient AI',
                                        'Production ML',
                                        'Explainable AI',
                                        'Edge Computing',
                                        'Hardware-Software Co-Design',
                                    ].map((item, index) => (
                                        <motion.span
                                            key={index}
                                            className="px-4 py-2 bg-[var(--bg-tertiary)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                                            style={{ borderRadius: '12px', fontSize: '14px' }}
                                        >
                                            {item}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
