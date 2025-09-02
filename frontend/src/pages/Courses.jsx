import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { StarIcon, UserGroupIcon, PlayIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['Programming', 'DSA', 'Web D', 'Data Science'];

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await api.get('/courses');
                setCourses(response.data.data);
            } catch (error) {
                toast.error("Could not fetch courses.");
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    if (loading) {
        return <div className="text-center pt-32 text-white">Loading courses...</div>;
    }

    return (
        <section className="py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Explore Courses</h2>
                <p className="text-primary-200 text-lg max-w-2xl mx-auto">
                    Discover thousands of courses taught by industry experts.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                            activeCategory === category
                            ? 'bg-white text-purple-600 shadow-lg'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map((course) => (
                    <div key={course._id} className="glass-effect rounded-xl overflow-hidden card-hover group">
                        <div className="relative">
                            <div className="w-full h-48 bg-white/10 flex items-center justify-center">
                                 <BookOpenIcon className="h-16 w-16 text-white/20"/>
                            </div>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Link to={`/courses/${course._id}`}>
                                    <PlayIcon className="h-12 w-12 text-white" />
                                </Link>
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-200 transition-colors">
                                {course.title}
                            </h3>
                            <p className="text-primary-100 text-sm mb-3">by {course.instructor.username}</p>

                            <div className="flex items-center space-x-4 mb-4 text-sm text-primary-100">
                                <div className="flex items-center space-x-1">
                                    <StarIconSolid className="h-4 w-4 text-yellow-400" />
                                    <span>{course.rating || 'N/A'}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <UserGroupIcon className="h-4 w-4" />
                                    <span>{course.enrolledStudents || 0}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-white">${course.price}</span>
                                <Link to={`/courses/${course._id}`} className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-primary-100 transition-all duration-300 transform hover:scale-105">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Courses;