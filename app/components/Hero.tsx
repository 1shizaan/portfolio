'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Hero() {
    const [displayText, setDisplayText] = useState('');
    const fullText = "I don't build AI projects. I build solutions to real problems that happen to use AI.";

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setDisplayText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 40);

        return () => clearInterval(timer);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut" as const,
            },
        },
    };

    const nameLetters = "MOHI UDDIN".split('');

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden" id="hero">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] z-10 pointer-events-none" />

            {/* Radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(97,222,42,0.08)_0%,transparent_60%)] z-0 pointer-events-none" />

            <motion.div
                className="container mx-auto px-6 text-center z-20 relative"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Pre-title */}
                <motion.p
                    className="text-[var(--text-secondary)] text-sm tracking-[0.3em] uppercase mb-6"
                    variants={itemVariants}
                >
                    Welcome to my universe
                </motion.p>

                {/* Name with kinetic typography */}
                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 flex justify-center flex-wrap"
                    variants={itemVariants}
                >
                    {nameLetters.map((letter, index) => (
                        <motion.span
                            key={index}
                            className={letter === ' ' ? 'mx-3 md:mx-5' : 'gradient-text'}
                            initial={{ opacity: 0, y: 50, rotateX: -90 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.5 + index * 0.08,
                                ease: [0.4, 0, 0.2, 1],
                            }}
                            whileHover={{
                                scale: 1.1,
                                transition: { duration: 0.2 },
                            }}
                            style={{ display: 'inline-block' }}
                        >
                            {letter === ' ' ? '\u00A0' : letter}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* Role */}
                <motion.p
                    className="text-xl md:text-2xl text-[var(--text-secondary)] mb-10"
                    variants={itemVariants}
                >
                    <span className="text-[var(--accent-primary)]">AI Systems Engineer</span> & Problem Solver
                </motion.p>

                {/* Typewriter tagline */}
                <motion.div
                    variants={itemVariants}
                    style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '80px', marginTop: '24px' }}
                >
                    <p style={{ fontSize: '1.25rem', lineHeight: '2', textAlign: 'center', color: '#F1F1F2', minHeight: '80px' }}>
                        "{displayText}
                        <motion.span
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            style={{ display: 'inline-block', width: '3px', height: '24px', backgroundColor: '#61DE2A', marginLeft: '4px', verticalAlign: 'middle' }}
                        />
                        "
                    </p>
                </motion.div>

                {/* Stats - Simplified */}
                <motion.div
                    variants={itemVariants}
                    style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginBottom: '48px', flexWrap: 'wrap' }}
                >
                    {[
                        { number: '20+', label: 'Projects Built' },
                        { number: 'IIT', label: 'Validated' },
                        { number: '95%', label: 'Cost Reduction' },
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="text-center px-6 py-4 bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)]"
                            style={{ borderRadius: '16px' }}
                        >
                            <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.number}</p>
                            <p className="text-[var(--text-secondary)] text-sm uppercase tracking-wider mt-1">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    className="flex flex-wrap justify-center gap-4"
                    variants={itemVariants}
                >
                    <motion.a
                        href="#projects"
                        className="btn-primary inline-flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View My Work
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </motion.a>
                    <motion.a
                        href="#contact"
                        className="btn-outline inline-flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Initialize Collaboration
                    </motion.a>
                </motion.div>
            </motion.div>
        </section>
    );
}
