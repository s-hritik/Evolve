import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrophyIcon, FireIcon, ClockIcon, ChartBarIcon, AcademicCapIcon } from '@heroicons/react/24/outline';
import api from '../api/axios';
import toast from 'react-hot-toast';

const iconMap = {
    AcademicCapIcon,
    FireIcon,
    TrophyIcon,
};

const Progress = () => {
    const [progressData, setProgressData] = useState(null);
    const [weeklyData, setWeeklyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const [summaryResponse, weeklyResponse] = await Promise.all([
                    api.get('/progress/summary'),
                    api.get('/progress/weekly-activity')
                ]);
                setProgressData(summaryResponse.data.data);
                setWeeklyData(weeklyResponse.data.data);
            } catch (error) {
                toast.error("Could not load progress data.");
            } finally {
                setLoading(false);
            }
        };
        fetchProgress();
    }, []);

    if (loading) return <div className="text-center pt-32">Loading your progress...</div>;
    if (!progressData) return <div className="text-center pt-32">Could not display progress.</div>;

    const skillColors = {
        'JavaScript': 'from-yellow-400 to-yellow-600',
        'Python': 'from-blue-400 to-blue-600',
        'CSS': 'from-purple-400 to-purple-600',
        'General': 'from-green-400 to-green-600',
    };

    return (
        <section className="py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Your Learning Journey</h2>
                <p className="text-primary-200 text-lg max-w-2xl mx-auto">
                    Track your progress, celebrate achievements, and stay motivated.
                </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-effect rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-white mb-6">Skill Development</h3>
                        <div className="space-y-4">
                            {progressData.skillProgress.map((skill) => (
                                <div key={skill.skill}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-white font-medium">{skill.skill}</span>
                                        <span className="text-primary-200 text-sm">{skill.level}%</span>
                                    </div>
                                    <div className="bg-white/20 rounded-full h-3">
                                        <div className={`bg-gradient-to-r ${skillColors[skill.skill] || skillColors['General']} h-3 rounded-full`} style={{ width: `${skill.level}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <aside className="space-y-8">
                    <div className="glass-effect rounded-xl p-6 text-center">
                        <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <FireIcon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{progressData.streak} Days</h3>
                        <p className="text-primary-100">Learning Streak</p>
                    </div>

                    <div className="glass-effect rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center"><TrophyIcon className="h-5 w-5 mr-2" />Recent Achievements</h3>
                        <div className="space-y-3">
                            {progressData.achievements.map((achievement) => {
                                const IconComponent = iconMap[achievement.icon] || TrophyIcon;
                                return (
                                <div key={achievement.title} className="flex items-center space-x-3">
                                    <div className="bg-yellow-500 rounded-full p-2">
                                        <IconComponent className="h-4 w-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-white text-sm font-medium">{achievement.title}</p>
                                        <p className="text-primary-200 text-xs">{achievement.date}</p>
                                    </div>
                                </div>
                            )})}
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Progress;