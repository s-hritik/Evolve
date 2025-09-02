import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayIcon, SparklesIcon, DevicePhoneMobileIcon, ChatBubbleLeftRightIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const features = [
    { icon: SparklesIcon, title: 'AI-Powered Learning', description: 'Personalized learning paths adapted to your pace and style.' },
    { icon: DevicePhoneMobileIcon, title: 'Mobile Learning', description: 'Learn anywhere, anytime with our responsive mobile-first design.' },
    { icon: ChatBubbleLeftRightIcon, title: 'Real-time Collaboration', description: 'Interactive discussions, group projects, and peer-to-peer learning.' },
    { icon: ChartBarIcon, title: 'Advanced Analytics', description: 'Detailed progress tracking with insights for improvement.' },
];

const Home = () => {
    return (
        <div className="py-24 text-white">
            <section className="text-center mb-24">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                >
                    Learn Without <span className="gradient-text">Limits</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-xl text-primary-200 mb-8 max-w-2xl mx-auto"
                >
                    Experience the future of education with our AI-powered learning platform. Personalized courses and real-time collaboration.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex gap-4 justify-center"
                >
                    <Link to="/courses" className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-primary-100 transition-transform transform hover:scale-105 shadow-lg">
                        Explore Courses
                    </Link>
                    <button className="flex items-center justify-center space-x-2 bg-white/10 px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20">
                        <PlayIcon className="h-5 w-5" />
                        <span>Watch Demo</span>
                    </button>
                </motion.div>
            </section>

            <section>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Unique Features</h2>
                    <p className="text-primary-100 text-lg max-w-3xl mx-auto">
                        Experience learning like never before with our cutting-edge tools.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-effect rounded-xl p-6 card-hover text-center"
                        >
                            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4 mx-auto">
                                <feature.icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-primary-100 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;