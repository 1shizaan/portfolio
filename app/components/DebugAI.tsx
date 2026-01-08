'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function DebugAI() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const roadmap = [
        { month: '1-2', title: 'MVP', features: ['VS Code Extension', 'Error Capture', 'Context Extraction', 'Root Cause Analysis'] },
        { month: '3-4', title: 'Intelligence', features: ['Codebase Indexing', 'Cross-file Reasoning', 'Pattern Memory', 'Faster Responses'] },
        { month: '5-6', title: 'Product', features: ['Auto-patch Preview', 'Confidence Scoring', 'Debug History', 'Paid Tiers'] },
    ];

    return (
        <section id="debugai" className="py-16 relative overflow-hidden" ref={ref}>
            {/* Background Accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--accent-primary)]/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '48px' }}
                >
                    <p className="text-[var(--accent-secondary)] text-sm tracking-[0.2em] uppercase mb-4">
            // Next Mission
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        <span className="gradient-text">DebugAI</span>
                    </h2>
                    <p style={{ color: '#888888', fontSize: '1.25rem', lineHeight: '1.75', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
                        Autonomous debugging for AI-generated code when humans and Copilot fail
                    </p>
                </motion.div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Problem & Solution */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8"
                    >
                        {/* The Problem */}
                        <div
                            className="bg-[var(--bg-secondary)] border-l-4 border-red-500"
                            style={{ borderRadius: '0 20px 20px 0', padding: '28px 32px' }}
                        >
                            <h3 className="text-lg font-semibold text-red-400 mb-4">The Problem</h3>
                            <p className="text-[var(--text-secondary)] leading-relaxed">
                                The modern developer problem is NOT writing code anymore. It's
                                <span className="text-[var(--text-primary)]"> debugging AI-generated mess at scale</span>.
                                Devs use Copilot/Cursor, generate hundreds of lines, code looks correct, but tests fail,
                                runtime breaks, edge cases explode.
                            </p>
                        </div>

                        {/* Why Copilot Fails */}
                        <div
                            className="bg-[var(--bg-secondary)] border-l-4 border-yellow-500"
                            style={{ borderRadius: '0 20px 20px 0', padding: '28px 32px' }}
                        >
                            <h3 className="text-lg font-semibold text-yellow-400 mb-4">Why Copilot Fails Here</h3>
                            <ul className="space-y-3 text-[var(--text-secondary)]">
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
                                    Local context only (no cross-file reasoning)
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
                                    Token-limited with no project understanding
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
                                    No learning from past failures
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/50" />
                                    Optimized for writing, not debugging
                                </li>
                            </ul>
                        </div>

                        {/* My Solution */}
                        <div
                            className="bg-[var(--bg-secondary)] border-l-4 border-[var(--accent-primary)]"
                            style={{ borderRadius: '0 20px 20px 0', padding: '28px 32px' }}
                        >
                            <h3 className="text-lg font-semibold text-[var(--accent-primary)] mb-4">DebugAI Solution</h3>
                            <p className="text-[var(--text-secondary)] mb-5 leading-relaxed">
                                An autonomous debugging engine that captures failures, expands context beyond error lines,
                                performs codebase-level reasoning, and generates ranked fixes with confidence scores.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {['VS Code Extension', 'Project-Aware', 'Root Cause Analysis', 'Pattern Memory'].map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="px-4 py-2 text-sm bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                                        style={{ borderRadius: '12px' }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: 6-Month Roadmap */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-8 text-center">
                            6-Month Roadmap
                        </h3>

                        <div className="space-y-6">
                            {roadmap.map((phase, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ delay: 0.5 + index * 0.15 }}
                                    className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] relative overflow-hidden group hover:border-[var(--accent-primary)]/30 transition-all duration-300"
                                    style={{ borderRadius: '24px', padding: '28px' }}
                                >
                                    {/* Progress Indicator */}
                                    <div
                                        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-primary)]/50"
                                        style={{ width: `${((index + 1) / roadmap.length) * 100}%` }}
                                    />

                                    <div className="flex items-start gap-5">
                                        <div
                                            className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--accent-primary)]/20"
                                            style={{ borderRadius: '16px' }}
                                        >
                                            <span className="text-[var(--accent-primary)] font-bold">M{phase.month}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-3">
                                                {phase.title}
                                            </h4>
                                            <ul className="space-y-2">
                                                {phase.features.map((feature, idx) => (
                                                    <li key={idx} className="text-sm text-[var(--text-secondary)] flex items-center gap-3">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Goal */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ delay: 1 }}
                            className="mt-8 text-center bg-[var(--bg-secondary)] border border-[var(--accent-primary)]/20"
                            style={{ borderRadius: '20px', padding: '24px' }}
                        >
                            <p className="text-[var(--text-secondary)]">
                                <span className="text-[var(--accent-primary)] font-semibold">Long-term Vision:</span> Code breaks → DebugAI fixes → Dev approves
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
