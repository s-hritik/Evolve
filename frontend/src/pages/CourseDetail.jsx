import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { ChevronDownIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { useAuth } from '../hooks/useAuth';

const CourseDetail = () => {
    const { courseId } = useParams();
    const { user } = useAuth();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [openModule, setOpenModule] = useState(null);

    useEffect(() => {
        const fetchCourseAndStatus = async () => {
            try {
                const courseResponse = await api.get(`/courses/${courseId}`);
                setCourse(courseResponse.data.data);

                if (user) {
                    const enrollmentsResponse = await api.get('/enroll/my-courses');
                    const userCourses = enrollmentsResponse.data.data;
                    const enrollmentStatus = userCourses.some(enrollment => enrollment.course._id === courseId);
                    setIsEnrolled(enrollmentStatus);
                }
            } catch (error) {
                toast.error("Could not fetch course details.");
            } finally {
                setLoading(false);
            }
        };
        fetchCourseAndStatus();
    }, [courseId, user]);

    const handleEnroll = async () => {
        const loadingToast = toast.loading("Enrolling...");
        try {
            await api.post(`/enroll/${courseId}/enroll`);
            toast.dismiss(loadingToast);
            toast.success("Successfully enrolled! You can now start learning.");
            setIsEnrolled(true);
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error(error.response?.data?.message || "Enrollment failed.");
        }
    };

    if (loading) return <div className="text-center pt-32">Loading course...</div>;
    if (!course) return <div className="text-center pt-32">Course not found.</div>;


    const toggleModule = (moduleId) => {
        setOpenModule(openModule === moduleId ? null : moduleId);
    };

    const renderActionButton = () => {
        if (user && user._id === course.instructor._id) {
            return (
                <div className="w-full bg-white/10 text-white px-6 py-3 rounded-lg font-semibold text-center">
                    You are the Instructor
                </div>
            );
        }

        if (isEnrolled) {
            return (
                <div className="w-full flex items-center justify-center bg-green-500/30 text-green-300 px-6 py-3 rounded-lg font-semibold cursor-default">
                    <CheckCircleIcon className="h-5 w-5 mr-2" />
                    Enrolled
                </div>
            );
        }

        return (
            <button onClick={handleEnroll} className="w-full bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-100 transition-all duration-300">
                Enroll in Course
            </button>
        );
    };

    return (
        <div className="py-24">
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
                    <p className="text-primary-200 mb-4">Created by {course.instructor.username}</p>
                    <p className="text-primary-100 leading-relaxed mb-8">{course.description}</p>

                    <h2 className="text-2xl font-bold mb-4">Course Content</h2>
                    <div className="space-y-4">
                        {course.modules.map((module) => (
                            <div key={module._id} className="glass-effect rounded-lg overflow-hidden">
                                <button
                                    onClick={() => toggleModule(module._id)}
                                    className="w-full text-left p-4 flex justify-between items-center hover:bg-white/5"
                                >
                                    <span className="font-semibold text-lg">{module.title}</span>
                                    <ChevronDownIcon className={`h-5 w-5 transition-transform ${openModule === module._id ? 'rotate-180' : ''}`} />
                                </button>
                                {openModule === module._id && (
                                    <ul className="p-4 pt-0">
                                        {module.lessons.map((lesson) => (
                                            <li key={lesson._id} className="border-t border-white/10">
                                                <Link to={isEnrolled ? `/courses/${courseId}/lessons/${lesson._id}` : '#'} className={`block p-3 rounded ${isEnrolled ? 'hover:bg-white/10' : 'cursor-not-allowed text-gray-400'}`}>
                                                    {lesson.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="glass-effect rounded-xl p-6 sticky top-24">
                        <h3 className="text-2xl font-bold mb-4">Get Started</h3>
                        <p className="text-primary-200 mb-6">Gain full access to all lessons and materials.</p>
                        {renderActionButton()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;