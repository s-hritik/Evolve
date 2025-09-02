import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadingToast = toast.loading('Creating account...');
        try {
            await api.post('/users/register', formData);
            toast.dismiss(loadingToast);
            toast.success('Account created! Please log in.');
            navigate('/login');
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error(error.response?.data?.message || 'Registration failed.');
        }
    };

    return (
        <div className="flex items-center justify-center pt-24 pb-12">
            <div className="w-full max-w-md p-8 space-y-8 glass-effect rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-center text-white">Create Your Account</h2>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username" className="text-sm font-medium text-primary-200">Username</label>
                        <input
                            id="username" name="username" type="text" required
                            className="w-full px-3 py-2 mt-1 text-white bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                            placeholder="yourusername" onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-primary-200">Email address</label>
                        <input
                            id="email" name="email" type="email" required
                            className="w-full px-3 py-2 mt-1 text-white bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                            placeholder="you@example.com" onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-primary-200">Password</label>
                        <input
                            id="password" name="password" type="password" required
                            className="w-full px-3 py-2 mt-1 text-white bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                            placeholder="••••••••" onChange={handleChange}
                        />
                    </div>
                    <button type="submit" className="w-full px-4 py-3 font-semibold text-purple-700 bg-white rounded-lg hover:bg-primary-100 transition-colors">
                        Sign Up
                    </button>
                     <p className="text-sm text-center text-primary-200">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-white hover:underline">
                            Sign In
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;