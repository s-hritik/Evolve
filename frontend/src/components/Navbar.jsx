// src/components/Navbar.jsx

import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AcademicCapIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const activeLinkStyle = { color: '#e0f2fe', fontWeight: '600' };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-effect">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <AcademicCapIcon className="h-8 w-8 text-white" />
                        <span className="text-xl font-bold text-white">Evolve</span>
                    </Link>
                    
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/courses" className="text-white hover:text-primary-200" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Courses</NavLink>
                        {isAuthenticated && (
                            <>
                                <NavLink to="/dashboard" className="text-white hover:text-primary-200" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Dashboard</NavLink>
                                <NavLink to="/progress" className="text-white hover:text-primary-200" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Progress</NavLink>
                                <NavLink to="/community" className="text-white hover:text-primary-200" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Community</NavLink>
                                <NavLink to="/resources" className="text-white hover:text-primary-200" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Resources</NavLink>
                            </>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {user.role === 'instructor' && <Link to="/create-course" className="text-sm bg-white/10 px-3 py-1.5 rounded-md hover:bg-white/20">Create Course</Link>}
                                <button onClick={logout} title="Logout"><ArrowRightOnRectangleIcon className="h-6 w-6 text-white hover:text-primary-200" /></button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-white hover:text-primary-200 font-medium">Login</Link>
                                <Link to="/register" className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-primary-100">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;