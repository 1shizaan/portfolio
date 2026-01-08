'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SkillCategory {
    name: string;
    icon: string;
    skills: string[];
}

const skillCategories: SkillCategory[] = [
    {
        name: 'AI / Machine Learning',
        icon: '🧠',
        skills: ['TensorFlow', 'OpenCV', 'OpenAI API', 'RAG Architecture', 'NLP', 'Computer Vision', 'PyTorch'],
    },
    {
        name: 'Frontend',
        icon: '🎨',
        skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3'],
    },
    {
        name: 'Backend',
        icon: '⚙️',
        skills: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'RESTful APIs', 'JWT Auth', 'AES Encryption'],
    },
    {
        name: 'DevOps & Tools',
        icon: '🛠️',
        skills: ['Docker', 'AWS EC2', 'Git', 'Postman', 'Linux', 'CI/CD'],
    },
    {
        name: 'Hardware & IoT',
        icon: '🔌',
        skills: ['ESP32', 'Arduino', 'MEMS Sensors', 'Circuit Design', 'EasyEDA', 'Signal Processing'],
    },
    {
        name: 'Data & Analytics',
        icon: '📊',
        skills: ['NumPy', 'Pandas', 'Matplotlib', 'Data Visualization', 'Web Scraping', 'SQL'],
    },
];

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="skills" className="py-32 relative" ref={ref}>
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <p className="text-[var(--accent-primary)] text-sm tracking-[0.2em] uppercase mb-4">
            // The Technical Stack
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                        Skills & <span className="gradient-text">Expertise</span>
                    </h2>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                            className="bg-[var(--bg-secondary)] border border-[var(--bg-tertiary)] hover:border-[var(--accent-primary)]/30 transition-all duration-300"
                            style={{ borderRadius: '24px', padding: '32px' }}
                        >
                            {/* Category Header */}
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-4xl">{category.icon}</span>
                                <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                                    {category.name}
                                </h3>
                            </div>

                            {/* Skills Tags */}
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                        transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.03 }}
                                        className="px-4 py-2 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]/30 border border-transparent transition-all cursor-default"
                                        style={{ borderRadius: '12px', fontSize: '14px' }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Programming Languages Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 text-center"
                >
                    <p className="text-[var(--text-secondary)] mb-6 text-lg">Core Programming Languages</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Python', 'JavaScript', 'TypeScript', 'C'].map((lang, idx) => (
                            <motion.span
                                key={lang}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                transition={{ delay: 0.7 + idx * 0.1 }}
                                className="px-6 py-3 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 text-[var(--accent-primary)] font-medium"
                                style={{ borderRadius: '16px', fontSize: '16px' }}
                            >
                                {lang}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
