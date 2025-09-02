import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { BookOpenIcon, ClockIcon, TrophyIcon, FireIcon, CalendarIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const statIcons = {
        coursesInProgress: { icon: BookOpenIcon, color: 'bg-blue-500', name: 'Courses In Progress' },
        hoursLearned: { icon: ClockIcon, color: 'bg-green-500', name: 'Hours Learned' },
        achievements: { icon: TrophyIcon, color: 'bg-yellow-500', name: 'Achievements' },
        streakDays: { icon: FireIcon, color: 'bg-red-500', name: 'Streak Days' },
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [coursesResponse, statsResponse] = await Promise.all([
                    api.get('/enroll/my-courses'),
                    api.get('/users/dashboard-stats')
                ]);
                setEnrolledCourses(coursesResponse.data.data);
                setStats(statsResponse.data.data);
            } catch (error) {
                toast.error("Could not fetch your dashboard data.");
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    if (loading) return <div className="text-center pt-32 text-white">Loading your dashboard...</div>;

    return (
        <section className="py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Your Learning Dashboard</h2>
                <p className="text-primary-200 text-lg max-w-2xl mx-auto">
                    Track your progress, manage your courses, and achieve your learning goals.
                </p>
            </div>

            {stats && (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {Object.entries(stats).map(([key, value]) => {
                        const { icon: Icon, color, name } = statIcons[key];
                        return (
                            <div key={name} className="glass-effect rounded-xl p-6 card-hover">
                                <div className="flex items-center">
                                    <div className={`${color} rounded-lg p-3 mr-4`}>
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-white">{value}</p>
                                        <p className="text-primary-100 text-sm">{name}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h3 className="text-2xl font-bold text-white mb-6">Continue Learning</h3>
                    {enrolledCourses.length > 0 ? (
                        <div className="space-y-6">
                        {enrolledCourses.map(({ course, progress }) => (
                            <div key={course._id} className="glass-effect rounded-xl p-4 card-hover">
                                <div className="flex flex-col md:flex-row gap-4 items-center">
                                    <div className="w-full md:w-32 h-24 bg-white/10 rounded-lg flex-shrink-0"></div>
                                    <div className="flex-1 w-full">
                                        <h4 className="text-lg font-semibold text-white mb-1">{course.title}</h4>
                                        <p className="text-primary-200 text-sm mb-3">by {course.instructor.username}</p>
                                        <div className="flex items-center justify-between text-sm mb-1">
                                            <span className="text-primary-100">Progress</span>
                                            <span className="font-semibold text-white">{progress}%</span>
                                        </div>
                                        <div className="bg-white/20 rounded-full h-2 w-full">
                                            <div className="bg-gradient-to-r from-secondary-400 to-primary-400 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                                        </div>
                                    </div>
                                    <Link to={`/courses/${course._id}`} className="mt-4 md:mt-0 w-full md:w-auto flex-shrink-0 bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-primary-100 transition-colors">
                                        Resume
                                    </Link>
                                </div>
                            </div>
                        ))}
                        </div>
                    ) : (
                         <div className="text-center py-12 glass-effect rounded-lg">
                            <BookOpenIcon className="h-12 w-12 mx-auto text-primary-200 mb-4" />
                            <h3 className="text-xl font-semibold text-white">No Courses Enrolled</h3>
                            <p className="text-primary-200 mt-2 mb-4">Your enrolled courses will appear here.</p>
                            <Link to="/courses" className="bg-white px-4 py-2 rounded-md text-purple-600 font-semibold hover:bg-primary-100">
                                Browse Courses
                            </Link>
                        </div>
                    )}
                </div>
                
                <div className="space-y-6">
                    <div className="glass-effect rounded-xl p-6">
                         <h3 className="text-lg font-semibold text-white mb-4 flex items-center"><CalendarIcon className="h-5 w-5 mr-2" /> Upcoming Events</h3>
                    </div>
                    <div className="glass-effect rounded-xl p-6">
                         <h3 className="text-lg font-semibold text-white mb-4 flex items-center"><ChartBarIcon className="h-5 w-5 mr-2" /> Weekly Performance</h3>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dashboard;