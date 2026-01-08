'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [copied, setCopied] = useState(false);

    const email = 't.d.m.mohi@gmail.com';

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const contactLinks = [
        {
            name: 'Email',
            value: email,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            href: `mailto:${email}`,
            action: handleCopy,
        },
        {
            name: 'LinkedIn',
            value: 'Mohi Uddin',
            icon: (
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            href: 'https://www.linkedin.com/in/mohammed-mohi-uddin-13b818333',
        },
        {
            name: 'Phone',
            value: '+91-7842449809',
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            href: 'tel:+917842449809',
        },
    ];

    return (
        <section id="contact" className="py-32 relative" ref={ref}>
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent-primary)]/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                {/* Section Header with more spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-6">
            // Initialize Collaboration
                    </p>
                </motion.div>

                {/* Main Heading - Separated */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                </motion.div>

                {/* Tagline - More prominent */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{ textAlign: 'center', marginBottom: '64px' }}
                >
                    <p style={{ color: '#888888', fontSize: '1.25rem', lineHeight: '1.75', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                        Looking for <span style={{ color: '#61DE2A', fontWeight: '500' }}>summer 2026 research internships</span> and collaboration opportunities.
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {contactLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            target={link.name === 'LinkedIn' ? '_blank' : undefined}
                            rel={link.name === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] hover:border-[var(--accent-primary)]/30 text-center group cursor-pointer transition-all duration-300"
                            style={{ borderRadius: '24px', padding: '36px 28px' }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            onClick={(e) => {
                                if (link.action) {
                                    e.preventDefault();
                                    link.action();
                                }
                            }}
                        >
                            <div className="text-[var(--accent-primary)] mb-5 flex justify-center group-hover:scale-110 transition-transform">
                                {link.icon}
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] mb-3">{link.name}</p>
                            <p className="text-[var(--text-primary)] font-medium text-lg break-all">
                                {link.name === 'Email' && copied ? '✓ Copied!' : link.value}
                            </p>
                        </motion.a>
                    ))}
                </div>

                {/* Location */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-center mb-12"
                >
                    <p className="text-[var(--text-secondary)] flex items-center justify-center gap-3 text-lg">
                        <svg className="w-5 h-5 text-[var(--accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Hyderabad, India
                    </p>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.7 }}
                    className="text-center mt-8"
                >
                    <motion.a
                        href={`mailto:${email}?subject=Collaboration Inquiry&body=Hi Mohi,%0D%0A%0D%0AI came across your portfolio and...`}
                        className="btn-primary inline-flex items-center gap-3 text-lg px-10 py-5"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Send Message
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
