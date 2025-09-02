import React, { useState, useEffect } from 'react';
import { DocumentTextIcon, VideoCameraIcon, CodeBracketIcon, ArrowDownTrayIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Resources = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const response = await api.get('/resources');
                setResources(response.data.data);
            } catch (error) {
                toast.error("Could not fetch resources.");
            } finally {
                setLoading(false);
            }
        };
        fetchResources();
    }, []);

    const filteredResources = resources.filter(res => res.title.toLowerCase().includes(searchTerm.toLowerCase()));

    const getIcon = (type) => {
        switch (type) {
            case 'Document': return <DocumentTextIcon className="h-8 w-8 text-white/40" />;
            case 'Code': return <CodeBracketIcon className="h-8 w-8 text-white/40" />;
            case 'Video': return <VideoCameraIcon className="h-8 w-8 text-white/40" />;
            default: return null;
        }
    };

    if (loading) return <div className="text-center pt-32">Loading resources...</div>;

    return (
        <section className="py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Learning Resources</h2>
                <p className="text-primary-200 text-lg max-w-2xl mx-auto">
                    Access curated resources, templates, and tools to accelerate your learning.
                </p>
            </div>

            <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                    <MagnifyingGlassIcon className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((resource) => (
                    <div key={resource._id} className="glass-effect rounded-xl overflow-hidden card-hover group">
                        <div className="relative h-40 bg-white/5 flex items-center justify-center">
                            {getIcon(resource.type)}
                            <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <ArrowDownTrayIcon className="h-8 w-8 text-white" />
                            </a>
                        </div>
                        <div className="p-6">
                            <span className="text-xs bg-secondary-500/20 text-secondary-200 px-2 py-1 rounded-full">{resource.type}</span>
                            <h3 className="text-lg font-semibold text-white mt-2 mb-2 group-hover:text-primary-200">{resource.title}</h3>
                            <p className="text-primary-100 text-sm mb-4">{resource.description}</p>
                            <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-white text-purple-600 font-semibold py-2 rounded-lg hover:bg-primary-100">
                                Download
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Resources;