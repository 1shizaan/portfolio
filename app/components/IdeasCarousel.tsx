'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

interface Idea {
    id: string;
    title: string;
    tagline: string;
    description: string;
    features: string[];
    category: string;
    icon: string;
}

const ideas: Idea[] = [
    {
        id: 'ainest',
        title: 'AiNest',
        tagline: 'One platform for all your AI tools',
        description: 'A unified platform that aggregates and organizes various AI tools into a single, cohesive interface for maximum productivity.',
        features: ['AI Tool Aggregation', 'Unified Dashboard', 'Smart Recommendations'],
        category: 'Platform',
        icon: '🧠',
    },
    {
        id: 'travelmate',
        title: 'TravelMate',
        tagline: 'AI-powered smart tourism assistant',
        description: 'One platform for every journey. Book travel, stay & food with smart filters. AI-powered trip planning with budget, weather, and vibe preferences.',
        features: ['All-in-One Planner', 'AI Chatbot', 'Eco-Friendly Suggestions', 'Hidden Gems Discovery'],
        category: 'Travel',
        icon: '🌍',
    },
    {
        id: 'cancare',
        title: 'CanCare',
        tagline: 'IoT-led kindness movement for stray animals',
        description: 'Technology-driven solution to help stray animals through IoT monitoring, community engagement, and automated feeding systems.',
        features: ['IoT Monitoring', 'Community Network', 'Automated Feeding'],
        category: 'Social Impact',
        icon: '🐾',
    },
    {
        id: 'zerowaste',
        title: 'ZeroWaste India',
        tagline: 'Tech-powered food waste reduction',
        description: 'Smart tech to tackle food wastage in India. E-commerce for surplus food, blockchain traceability, smart refrigerator monitoring.',
        features: ['Surplus E-Commerce', 'Blockchain Traceability', 'Predictive Analytics'],
        category: 'Sustainability',
        icon: '📉',
    },
    {
        id: 'stairsafe',
        title: 'StairSafe',
        tagline: 'Fall detection & emergency tech',
        description: 'Preventive tech for safer steps at home and hospitals. Camera + sensor monitoring with real-time AI fall detection.',
        features: ['AI Fall Detection', 'Emergency Alerts', 'Modular Design'],
        category: 'Health-Tech',
        icon: '🏥',
    },
    {
        id: 'breatheplus',
        title: 'Breathe+',
        tagline: 'Smart mask for urban warriors',
        description: 'Built-in air quality sensors monitoring PM2.5, CO, NO₂. Auto-regulates filtration based on AQI with mobile companion app.',
        features: ['AQI Sensors', 'Smart Filtration', 'Mobile App'],
        category: 'Health-Tech',
        icon: '🌬️',
    },
    {
        id: 'skystrap',
        title: 'SkyStrap',
        tagline: 'Helmet-cam to capture rides & skies',
        description: 'Wearable camera system designed for helmet integration, capturing adventures from a unique perspective.',
        features: ['4K Recording', 'Helmet Mount', 'Cloud Sync'],
        category: 'Hardware',
        icon: '🎥',
    },
    {
        id: 'ringcam',
        title: 'RingCam',
        tagline: 'Smarter home security from the door handle up',
        description: 'Advanced doorbell security system with AI-powered visitor recognition and smart notifications.',
        features: ['AI Recognition', 'Smart Alerts', 'Night Vision'],
        category: 'IoT',
        icon: '🚪',
    },
];

export default function IdeasCarousel() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [isPaused, setIsPaused] = useState(false);
    const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
    const [scrollPosition, setScrollPosition] = useState(0);
    const carouselRef = useRef<HTMLDivElement>(null);

    // Auto-scroll effect
    useEffect(() => {
        if (isPaused || selectedIdea) return;

        const interval = setInterval(() => {
            setScrollPosition((prev) => {
                const maxScroll = ideas.length * 340;
                const next = prev + 0.5;
                return next >= maxScroll ? 0 : next;
            });
        }, 20);

        return () => clearInterval(interval);
    }, [isPaused, selectedIdea]);

    return (
        <section id="ideas" className="py-16 relative overflow-hidden" ref={ref}>
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '48px', textAlign: 'center' }}
                >
                    <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
            // First Year Explorations
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        Early <span className="gradient-text">Ventures</span>
                    </h2>
                    <p style={{ color: '#888888', fontSize: '1.125rem', lineHeight: '1.75', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
                        Ideas I explored during my first year. Each solved real problems and shaped my engineering approach.
                    </p>
                </motion.div>
            </div>

            {/* Carousel Container */}
            <div
                className="relative py-4"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

                {/* Carousel */}
                <motion.div
                    ref={carouselRef}
                    className="flex gap-6 px-8"
                    animate={{ x: -scrollPosition }}
                    transition={{ type: "tween", ease: "linear", duration: 0 }}
                >
                    {/* Duplicate ideas for infinite scroll effect */}
                    {[...ideas, ...ideas].map((idea, index) => (
                        <motion.div
                            key={`${idea.id}-${index}`}
                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] hover:border-[var(--accent-primary)]/30 min-w-[320px] cursor-pointer group transition-all duration-300"
                            style={{ borderRadius: '24px', padding: '28px' }}
                            whileHover={{ y: -5 }}
                            onClick={() => setSelectedIdea(idea)}
                        >
                            {/* Icon & Category */}
                            <div className="flex justify-between items-start mb-5">
                                <span className="text-4xl">{idea.icon}</span>
                                <span
                                    className="px-3 py-1.5 text-xs bg-[var(--bg-tertiary)] text-[var(--accent-primary)]"
                                    style={{ borderRadius: '10px' }}
                                >
                                    {idea.category}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                                {idea.title}
                            </h3>
                            <p className="text-sm text-[var(--text-secondary)] mb-5">
                                {idea.tagline}
                            </p>

                            {/* Features Preview */}
                            <div className="flex flex-wrap gap-2">
                                {idea.features.slice(0, 2).map((feature, idx) => (
                                    <span
                                        key={idx}
                                        className="text-xs text-[var(--text-muted)] bg-[var(--bg-tertiary)] px-3 py-1.5"
                                        style={{ borderRadius: '8px' }}
                                    >
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Pause Indicator */}
                <AnimatePresence>
                    {isPaused && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute top-4 right-8 bg-[var(--bg-secondary)] px-4 py-2 text-sm text-[var(--text-secondary)] z-20"
                            style={{ borderRadius: '12px' }}
                        >
                            ⏸ Paused
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Idea Modal */}
            <AnimatePresence>
                {selectedIdea && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
                        onClick={() => setSelectedIdea(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                            style={{ borderRadius: '32px', padding: '40px' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-5">
                                    <span className="text-5xl">{selectedIdea.icon}</span>
                                    <div>
                                        <span
                                            className="px-3 py-1.5 text-xs bg-[var(--bg-tertiary)] text-[var(--accent-primary)] mb-3 inline-block"
                                            style={{ borderRadius: '10px' }}
                                        >
                                            {selectedIdea.category}
                                        </span>
                                        <h3 className="text-2xl font-bold gradient-text">{selectedIdea.title}</h3>
                                        <p className="text-[var(--text-secondary)]">{selectedIdea.tagline}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedIdea(null)}
                                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-3 bg-[var(--bg-tertiary)] transition-colors"
                                    style={{ borderRadius: '12px' }}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Description */}
                            <p className="text-[var(--text-primary)] mb-8 leading-relaxed text-lg">
                                {selectedIdea.description}
                            </p>

                            {/* Features as Graph Tree */}
                            <div style={{ marginBottom: '32px' }}>
                                <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888888', marginBottom: '24px', fontWeight: 500 }}>Feature Map</h4>

                                {/* Tree Structure */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>
                                    {/* Root Node */}
                                    <div
                                        style={{
                                            padding: '16px 32px',
                                            backgroundColor: '#61DE2A',
                                            color: '#0A0A0B',
                                            fontWeight: 600,
                                            borderRadius: '16px',
                                            fontSize: '1rem',
                                        }}
                                    >
                                        {selectedIdea.title}
                                    </div>

                                    {/* Vertical Line */}
                                    <div style={{ width: '2px', height: '32px', backgroundColor: 'rgba(97, 222, 42, 0.4)' }} />

                                    {/* Horizontal Branch Line */}
                                    <div style={{
                                        width: `${Math.min(selectedIdea.features.length * 180, 600)}px`,
                                        height: '2px',
                                        backgroundColor: 'rgba(97, 222, 42, 0.4)',
                                        position: 'relative'
                                    }}>
                                        {/* Small vertical lines for each feature */}
                                        {selectedIdea.features.map((_, idx) => (
                                            <div
                                                key={idx}
                                                style={{
                                                    position: 'absolute',
                                                    top: '0',
                                                    left: `${(idx + 0.5) * (100 / selectedIdea.features.length)}%`,
                                                    width: '2px',
                                                    height: '24px',
                                                    backgroundColor: 'rgba(97, 222, 42, 0.4)',
                                                    transform: 'translateX(-50%)'
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {/* Feature Nodes Container */}
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '24px', flexWrap: 'wrap' }}>
                                        {selectedIdea.features.map((feature, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                style={{
                                                    padding: '14px 24px',
                                                    backgroundColor: '#1e1e1e',
                                                    border: '1px solid rgba(97, 222, 42, 0.3)',
                                                    borderRadius: '14px',
                                                    color: '#F1F1F2',
                                                    fontSize: '0.9rem',
                                                }}
                                            >
                                                {feature}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Status */}
                            <div style={{ textAlign: 'center', paddingTop: '24px', borderTop: '1px solid #333333' }}>
                                <span style={{ color: '#666666' }}>Status: </span>
                                <span style={{ color: '#FFA500' }}>Early Exploration</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
