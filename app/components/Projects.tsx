'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

interface Project {
    id: string;
    title: string;
    subtitle: string;
    status: string;
    statusColor: string;
    metrics: string[];
    problem: string;
    solution: string;
    impact: string;
    tech: string[];
    year: string;
}

const projects: Project[] = [
    {
        id: 'matchledger',
        title: 'MatchLedger AI',
        subtitle: 'Hybrid AI-Powered Financial Reconciliation',
        status: 'Beta',
        statusColor: '#FFDD44',
        metrics: ['95% Cost Reduction', '95% Accuracy', '100K+ Transactions'],
        problem: 'Financial reconciliation is manual, error-prone, and expensive. Most "AI solutions" are just expensive API wrappers.',
        solution: 'Built a 4-layer hybrid architecture using pure mathematical rules first (amount matching, date proximity), invoking AI embeddings only for edge cases where deterministic logic fails.',
        impact: 'Proves that AI can be cost-efficient at production scale. Every API call has a price tag—my system achieves high accuracy while minimizing compute costs.',
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'React.js', 'Docker', 'AWS EC2', 'OpenAI API'],
        year: '2025',
    },
    {
        id: 'optixon',
        title: 'OptiXon',
        subtitle: 'Smart Eyewear for Health Monitoring',
        status: 'Research',
        statusColor: '#61DE2A',
        metrics: ['IIT Validated', '2nd Place Award', 'Hardware + AI'],
        problem: 'Health monitoring requires separate devices. What if your everyday eyeglasses could monitor heart rate, SpO₂, and blood pressure?',
        solution: 'Research-driven hardware-software integration. Finalized ESP32 + MEMS sensor specifications, designed low-power circuits, investigated ocular PPG for blood pressure measurement.',
        impact: 'Validated technical approach through consultations with M.Tech and B.Tech students at IIT Hyderabad. 2nd place at Techno Udbhav 2025.',
        tech: ['ESP32', 'MEMS Sensors', 'EasyEDA', 'Circuit Design', 'Signal Processing'],
        year: '2024',
    },
    {
        id: 'facial-fit',
        title: 'Facial Fit AI',
        subtitle: 'Computer Vision for Eyeglass Fitting',
        status: 'Completed',
        statusColor: '#4CAF50',
        metrics: ['85% Accuracy', '70% Pre-ML Baseline', 'Geometric AI'],
        problem: 'Eyeglass fitting is subjective and often leads to poor purchases. Computer vision can automate compatibility assessment.',
        solution: 'Developed model using OpenCV facial landmark detection. Key insight: achieved 70%+ accuracy with pure geometry before adding ML—proving when AI adds genuine value.',
        impact: 'Demonstrates disciplined approach: validate mathematical baselines before model complexity. This prevents overengineering.',
        tech: ['Python', 'OpenCV', 'TensorFlow', 'Facial Landmarks', 'Geometric Algorithms'],
        year: '2024',
    },
    {
        id: 'image-categorization',
        title: 'Image Categorization',
        subtitle: 'ResNet-based Classification System',
        status: 'Completed',
        statusColor: '#4CAF50',
        metrics: ['90%+ Accuracy', '12K Images', 'K-means + RL'],
        problem: 'Manual image categorization is tedious and doesn\'t scale. Needed automated grouping with high accuracy.',
        solution: 'Trained ResNet architecture on 12,000 web-scraped images. Implemented K-means clustering for automated grouping. Built reinforcement learning pipeline for enhanced performance.',
        impact: 'Full ML pipeline from data collection to deployment. Showcases ability to work with large datasets.',
        tech: ['Python', 'TensorFlow', 'ResNet', 'K-means', 'Web Scraping', 'RL'],
        year: '2024',
    },
    {
        id: 'rag-chatbot',
        title: 'RAG Q&A Chatbot',
        subtitle: 'Retrieval-Augmented Generation System',
        status: 'Completed',
        statusColor: '#4CAF50',
        metrics: ['IIT Internship', 'Vector DB', 'Semantic Search'],
        problem: 'Traditional chatbots hallucinate. RAG architecture grounds responses in actual documents.',
        solution: 'Built retrieval-augmented generation system combining vector databases with generative AI. Implemented semantic search, document chunking, and context-aware response generation.',
        impact: 'Completed during intensive GenAI + ML training at IIT Hyderabad. Recognized for technical soundness and result-oriented approach.',
        tech: ['Python', 'RAG Architecture', 'Vector Databases', 'NLP', 'Embeddings'],
        year: '2025',
    },
    {
        id: 'cold-email',
        title: 'Cold Email AI Agent',
        subtitle: 'AI-Powered Campaign Platform',
        status: 'Completed',
        statusColor: '#4CAF50',
        metrics: ['Full-Stack', 'API Optimized', '20 emails/day'],
        problem: 'Cold email campaigns require personalization at scale but most tools are expensive.',
        solution: 'Built full-stack AI-powered platform with intelligent content generation and scheduling. Optimized for free-tier API usage through intelligent queue management.',
        impact: 'Demonstrates ability to build production-ready full-stack applications with real-world constraints.',
        tech: ['React.js', 'FastAPI', 'OpenAI API', 'Mailgun', 'PostgreSQL'],
        year: '2025',
    },
];

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [hoveredProject, setHoveredProject] = useState<string | null>(null);

    return (
        <section id="projects" className="min-h-screen py-32 relative" ref={ref}>
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Section Header */}
                    <motion.div
                        className="mb-24"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: 'center' }}
                    >
                        <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
              // Solution Architectures
                        </p>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-10">
                            Featured <span className="gradient-text">Projects</span>
                        </h2>
                        <p style={{ color: '#888888', fontSize: '1.125rem', lineHeight: '1.75', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
                            Each project follows the same philosophy: identify a real problem, validate with mathematical baselines, then add AI where it genuinely adds value.
                        </p>
                    </motion.div>

                    {/* Projects List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="group relative"
                                onMouseEnter={() => setHoveredProject(project.id)}
                                onMouseLeave={() => setHoveredProject(null)}
                            >
                                {/* Animated Border Glow */}
                                <motion.div
                                    className="absolute -inset-[1px] bg-gradient-to-r from-[var(--accent-primary)]/50 via-[var(--accent-primary)] to-[var(--accent-primary)]/50 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"
                                    style={{ borderRadius: '20px' }}
                                />

                                <div
                                    className="relative cursor-pointer overflow-hidden transition-all duration-500"
                                    style={{
                                        borderRadius: '24px',
                                        backgroundColor: '#151515',
                                        border: '2px solid #333333',
                                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
                                    }}
                                    onClick={() => setSelectedProject(project)}
                                >
                                    {/* Top Accent Line */}
                                    <div
                                        className="absolute top-0 left-0 right-0 h-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        style={{ background: `linear-gradient(90deg, transparent, ${project.statusColor}, transparent)` }}
                                    />

                                    <div style={{ padding: '48px' }}>
                                        {/* Header Row */}
                                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-10">
                                            <div className="flex-1">
                                                {/* Year & Status */}
                                                <div className="flex items-center gap-4 mb-4">
                                                    <span className="text-[var(--text-muted)] text-sm font-mono">{project.year}</span>
                                                    <span
                                                        className="px-4 py-1.5 text-xs font-medium"
                                                        style={{
                                                            backgroundColor: `${project.statusColor}15`,
                                                            color: project.statusColor,
                                                            border: `1px solid ${project.statusColor}30`,
                                                            borderRadius: '20px'
                                                        }}
                                                    >
                                                        {project.status}
                                                    </span>
                                                </div>

                                                {/* Title with Arrow Hook */}
                                                <div className="flex items-center gap-4">
                                                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors duration-300">
                                                        {project.title}
                                                    </h3>
                                                    <motion.div
                                                        className="text-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity"
                                                        animate={hoveredProject === project.id ? { x: [0, 8, 0] } : {}}
                                                        transition={{ duration: 1, repeat: Infinity }}
                                                    >
                                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                        </svg>
                                                    </motion.div>
                                                </div>
                                                <p className="text-[var(--text-secondary)] text-lg mt-2">
                                                    {project.subtitle}
                                                </p>
                                            </div>

                                            {/* Metrics */}
                                            <div className="flex flex-wrap lg:flex-col gap-3 lg:items-end">
                                                {project.metrics.map((metric, idx) => (
                                                    <motion.span
                                                        key={idx}
                                                        className="px-5 py-2.5 text-sm font-semibold bg-[var(--bg-tertiary)] text-[var(--text-primary)] group-hover:bg-[var(--accent-primary)]/10 group-hover:text-[var(--accent-primary)] transition-all duration-300"
                                                        style={{ borderRadius: '14px' }}
                                                        initial={{ opacity: 0, x: 20 }}
                                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                                                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                                                    >
                                                        {metric}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Problem Preview - The Hook */}
                                        <div style={{ marginBottom: '40px', padding: '32px', borderRadius: '16px', backgroundColor: '#1e1e1e' }}>
                                            <p className="text-[var(--text-secondary)] leading-relaxed text-lg">
                                                <span className="text-red-400 font-semibold">The Problem: </span>
                                                {project.problem}
                                            </p>
                                        </div>

                                        {/* Tech Stack & CTA */}
                                        <div className="flex flex-wrap items-center justify-between gap-6">
                                            <div className="flex flex-wrap items-center gap-3">
                                                {project.tech.slice(0, 5).map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="text-sm text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                                                    >
                                                        {tech}{idx < 4 && idx < project.tech.length - 1 ? ' •' : ''}
                                                    </span>
                                                ))}
                                                {project.tech.length > 5 && (
                                                    <span className="text-sm text-[var(--accent-primary)]">+{project.tech.length - 5} more</span>
                                                )}
                                            </div>

                                            {/* Explore CTA */}
                                            <motion.div
                                                className="flex items-center gap-2 text-[var(--accent-primary)] font-medium"
                                                whileHover={{ x: 5 }}
                                            >
                                                <span>Explore Solution</span>
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0, 0, 0, 0.95)',
                            backdropFilter: 'blur(10px)',
                            zIndex: 50,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '32px',
                        }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25 }}
                            style={{
                                backgroundColor: '#151515',
                                border: '2px solid #333333',
                                borderRadius: '32px',
                                maxWidth: '900px',
                                width: '100%',
                                maxHeight: '85vh',
                                overflowY: 'auto',
                                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div style={{ padding: '48px' }}>
                                {/* Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                                            <span style={{ color: '#888888', fontSize: '14px', fontFamily: 'monospace' }}>{selectedProject.year}</span>
                                            <span
                                                style={{
                                                    padding: '6px 16px',
                                                    fontSize: '12px',
                                                    fontWeight: 500,
                                                    backgroundColor: `${selectedProject.statusColor}20`,
                                                    color: selectedProject.statusColor,
                                                    border: `1px solid ${selectedProject.statusColor}40`,
                                                    borderRadius: '20px'
                                                }}
                                            >
                                                {selectedProject.status}
                                            </span>
                                        </div>
                                        <h3 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '8px' }}>{selectedProject.title}</h3>
                                        <p style={{ color: '#888888', fontSize: '1.125rem' }}>{selectedProject.subtitle}</p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        style={{
                                            color: '#888888',
                                            padding: '12px',
                                            backgroundColor: '#222222',
                                            borderRadius: '12px',
                                            border: 'none',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Metrics */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '48px' }}>
                                    {selectedProject.metrics.map((metric, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                padding: '16px 24px',
                                                backgroundColor: '#1e1e1e',
                                                border: '1px solid rgba(97, 222, 42, 0.3)',
                                                borderRadius: '16px'
                                            }}
                                        >
                                            <span style={{ color: '#61DE2A', fontWeight: 'bold', fontSize: '1.125rem' }}>{metric}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Problem → Solution → Impact */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '48px' }}>
                                    <div style={{ borderLeft: '4px solid rgba(239, 68, 68, 0.5)', paddingLeft: '32px', paddingTop: '8px', paddingBottom: '8px' }}>
                                        <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#EF4444', marginBottom: '16px', fontWeight: 500 }}>The Problem</h4>
                                        <p style={{ color: '#F1F1F2', fontSize: '1.125rem', lineHeight: '1.75' }}>{selectedProject.problem}</p>
                                    </div>

                                    <div style={{ borderLeft: '4px solid rgba(97, 222, 42, 0.5)', paddingLeft: '32px', paddingTop: '8px', paddingBottom: '8px' }}>
                                        <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#61DE2A', marginBottom: '16px', fontWeight: 500 }}>My Solution</h4>
                                        <p style={{ color: '#F1F1F2', fontSize: '1.125rem', lineHeight: '1.75' }}>{selectedProject.solution}</p>
                                    </div>

                                    <div style={{ borderLeft: '4px solid rgba(59, 130, 246, 0.5)', paddingLeft: '32px', paddingTop: '8px', paddingBottom: '8px' }}>
                                        <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#3B82F6', marginBottom: '16px', fontWeight: 500 }}>The Impact</h4>
                                        <p style={{ color: '#F1F1F2', fontSize: '1.125rem', lineHeight: '1.75' }}>{selectedProject.impact}</p>
                                    </div>
                                </div>

                                {/* Tech Stack */}
                                <div style={{ paddingTop: '32px', borderTop: '1px solid #333333' }}>
                                    <h4 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888888', marginBottom: '20px', fontWeight: 500 }}>Tech Stack</h4>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                        {selectedProject.tech.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                style={{
                                                    padding: '10px 20px',
                                                    fontSize: '14px',
                                                    backgroundColor: '#1e1e1e',
                                                    color: '#F1F1F2',
                                                    border: '1px solid rgba(97, 222, 42, 0.2)',
                                                    borderRadius: '12px'
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
