import React from 'react';
import { AcademicCapIcon, EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Footer = () => {
    const footerLinks = {
        Platform: ['Courses', 'Instructors', 'Pricing', 'Enterprise'],
        Resources: ['Blog', 'Help Center', 'Community', 'API Docs'],
        Company: ['About Us', 'Careers', 'Press', 'Partners'],
    };

    return (
        <footer className="bg-black/20 backdrop-blur-sm border-t border-white/10 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <AcademicCapIcon className="h-8 w-8 text-white" />
                            <span className="text-2xl font-bold text-white">Evolve</span>
                        </div>
                        <p className="text-primary-100 mb-6 max-w-md">
                            Empowering learners worldwide with cutting-edge technology.
                        </p>
                    </div>

                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="text-white font-semibold mb-4">{category}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-primary-100 hover:text-white transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex justify-center items-center">
                    <p className="text-primary-100 text-sm">© 2025 Evolve - [Hritik]. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;