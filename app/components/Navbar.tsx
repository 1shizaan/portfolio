'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Ideas', href: '#ideas' },
    { name: 'Skills', href: '#skills' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Detect active section
            const sections = navItems.map(item => item.href.replace('#', ''));
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 200) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'py-2'
                    : 'py-4'
                    }`}
            >
                {/* Liquid Glass Background */}
                <div
                    className={`absolute inset-0 transition-all duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{
                        background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.8) 0%, rgba(10, 10, 10, 0.9) 50%, rgba(20, 20, 20, 0.8) 100%)',
                        backdropFilter: 'blur(20px) saturate(180%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                        borderBottom: '1px solid rgba(97, 222, 42, 0.1)',
                        boxShadow: isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)' : 'none',
                    }}
                />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex items-center justify-between h-12">
                        {/* Logo */}
                        <motion.a
                            href="#hero"
                            className="text-2xl font-bold relative group"
                            whileHover={{ scale: 1.05 }}
                        >
                            <span className="gradient-text">MU</span>
                            <motion.div
                                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent-primary)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform"
                            />
                        </motion.a>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navItems.map((item) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    className={`px-4 py-2 text-base font-medium transition-all duration-300 relative ${activeSection === item.href.replace('#', '')
                                        ? 'text-[var(--accent-primary)]'
                                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                        }`}
                                    style={{ borderRadius: '8px' }}
                                    whileHover={{
                                        backgroundColor: 'rgba(97, 222, 42, 0.1)',
                                    }}
                                >
                                    {item.name}
                                    {activeSection === item.href.replace('#', '') && (
                                        <motion.div
                                            layoutId="activeSection"
                                            className="absolute bottom-0 left-2 right-2 h-0.5 bg-[var(--accent-primary)]"
                                            style={{ borderRadius: '2px' }}
                                        />
                                    )}
                                </motion.a>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <motion.button
                            className="md:hidden text-[var(--text-primary)] p-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 pt-20 md:hidden"
                        style={{
                            background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.98) 0%, rgba(10, 10, 10, 0.95) 100%)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        <div className="flex flex-col items-center gap-6 p-6">
                            {navItems.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-xl text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
