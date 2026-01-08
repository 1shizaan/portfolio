'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="relative">
            {/* Liquid Glass Footer */}
            <div
                className="relative py-20"
                style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(20, 20, 20, 0.6) 20%, rgba(10, 10, 10, 0.9) 100%)',
                }}
            >
                {/* Glass overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        backdropFilter: 'blur(10px) saturate(150%)',
                        WebkitBackdropFilter: 'blur(10px) saturate(150%)',
                        borderTop: '2px solid rgba(97, 222, 42, 0.3)',
                        boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.05)',
                    }}
                />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Brand */}
                        <motion.div
                            className="flex items-center gap-3"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-2xl font-bold gradient-text">MU</span>
                            <span className="text-[var(--text-muted)] text-sm">|</span>
                            <span className="text-[var(--text-secondary)] text-sm">Mohammed Mohi Uddin</span>
                        </motion.div>

                        {/* Quick Links */}
                        <motion.div
                            className="flex items-center gap-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            {['About', 'Projects', 'Contact'].map((link) => (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] text-sm transition-colors"
                                >
                                    {link}
                                </a>
                            ))}
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <a
                                href="https://www.linkedin.com/in/mohammed-mohi-uddin-13b818333"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a
                                href="mailto:t.d.m.mohi@gmail.com"
                                className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                        </motion.div>
                    </div>

                    {/* Bottom Bar */}
                    <motion.div
                        className="mt-12 pt-8 border-t border-[var(--bg-tertiary)] text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <p className="text-[var(--text-muted)] text-sm">
                            © 2026 Mohammed Mohi Uddin • Built with
                            <span className="text-[var(--accent-primary)]"> Next.js</span> &
                            <span className="text-[var(--accent-primary)]"> Framer Motion</span>
                        </p>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
