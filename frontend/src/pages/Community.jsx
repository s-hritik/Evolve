import { useState, useEffect } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { ChatBubbleLeftRightIcon, HeartIcon, ShareIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

const Community = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [loading, setLoading] = useState(true);

    const [replyingTo, setReplyingTo] = useState(null);
    const [replyContent, setReplyContent] = useState('');

    useEffect(() => {
        const fetchEnrolledCourses = async () => {
            try {
                const response = await api.get('/enroll/my-courses');
                const courses = response.data.data.map(enrollment => enrollment.course);
                setEnrolledCourses(courses);
                if (courses.length > 0) {
                    setSelectedCourse(courses[0]._id);
                }
            } catch (error) {
                toast.error("Could not fetch your courses for the community forum.");
            }
        };
        fetchEnrolledCourses();
    }, []);

    useEffect(() => {
        if (!selectedCourse) {
            setLoading(false);
            return;
        };

        const fetchPosts = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/posts/course/${selectedCourse}`);
                setPosts(response.data.data);
            } catch (error) {
                toast.error("Could not fetch posts for this course.");
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, [selectedCourse]);

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        const loadingToast = toast.loading("Creating your post...");
        try {
            const response = await api.post('/posts', {
                ...newPost,
                courseId: selectedCourse
            });
            const postWithAuthor = { ...response.data.data, author: { username: user.username } };
            setPosts([postWithAuthor, ...posts]);
            setNewPost({ title: '', content: '' });
            toast.dismiss(loadingToast);
            toast.success("Post created successfully!");

        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error("Failed to create post.");
        }
    };

    const handleLikePost = async (postId) => {
        try {
            const response = await api.post(`/posts/${postId}/like`);
            const updatedPost = response.data.data;
            setPosts(posts.map(post => (post._id === postId ? { ...updatedPost, author: post.author, replies: post.replies } : post)));
        } catch (error) {
            toast.error("Failed to update like status.");
        }
    };

    const handleAddReply = async (e, postId) => {
        e.preventDefault();
        if (!replyContent) return;

        const loadingToast = toast.loading("Posting reply...");
        try {
            const response = await api.post(`/posts/${postId}/reply`, { content: replyContent });
            const updatedPost = response.data.data;
            setPosts(posts.map(post => (post._id === postId ? { ...updatedPost, author: post.author } : post)));

            toast.dismiss(loadingToast);
            toast.success("Reply posted!");
            setReplyContent('');
            setReplyingTo(null);

        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error("Failed to post reply.");
        }
    };

    return (
        <div className="py-24">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Learning Community</h2>
                <p className="text-primary-200 text-lg max-w-2xl mx-auto">
                    Connect, collaborate, and learn with your peers.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-effect rounded-xl p-6">
                        <h3 className="text-xl font-bold mb-4">Create a New Post</h3>
                        <form onSubmit={handlePostSubmit} className="space-y-4">
                            <div>
                                <select
                                    value={selectedCourse}
                                    onChange={(e) => setSelectedCourse(e.target.value)}
                                    className="w-full p-2 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-primary-300 outline-none"
                                >
                                    {enrolledCourses.map(course => (
                                        <option key={course._id} value={course._id} className="bg-gray-800">{course.title}</option>
                                    ))}
                                </select>
                            </div>
                            <input
                                type="text"
                                placeholder="Post Title"
                                value={newPost.title}
                                onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                                className="w-full p-2 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-primary-300 outline-none"
                                required
                            />
                            <textarea
                                placeholder={`What's on your mind, ${user?.username || ''}?`}
                                value={newPost.content}
                                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                                className="w-full p-2 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-primary-300 outline-none"
                                rows="4"
                                required
                            ></textarea>
                            <button type="submit" className="w-full bg-white text-purple-600 font-semibold py-2 rounded-lg hover:bg-primary-100">Post</button>
                        </form>
                    </div>

                    {loading ? <p className="text-center">Loading posts...</p> : posts.map(post => (
                        <div key={post._id} className="glass-effect rounded-xl p-6">
                           <div className="flex items-start space-x-4">
                                <div>
                                    <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center font-bold text-xl flex-shrink-0">
                                        {post.author.username.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{post.author.username}</p>
                                    <p className="text-xs text-primary-200 mb-2">{new Date(post.createdAt).toLocaleString()}</p>
                                    <h4 className="text-lg font-bold mb-2">{post.title}</h4>
                                    <p className="text-primary-100 whitespace-pre-wrap">{post.content}</p>

                                    <div className="flex items-center space-x-6 text-primary-200 mt-4">
                                        <button onClick={() => handleLikePost(post._id)} className="flex items-center space-x-1 hover:text-red-400 transition-colors">
                                            {post.likes?.includes(user._id) ? <HeartIconSolid className="h-4 w-4 text-red-500" /> : <HeartIcon className="h-4 w-4" />}
                                            <span>{post.likes?.length || 0}</span>
                                        </button>
                                        <button onClick={() => setReplyingTo(replyingTo === post._id ? null : post._id)} className="flex items-center space-x-1 hover:text-white">
                                            <ChatBubbleLeftRightIcon className="h-4 w-4" />
                                            <span>{post.replies?.length || 0}</span>
                                        </button>
                                        <button className="flex items-center space-x-1 hover:text-white"><ShareIcon className="h-4 w-4" /><span>Share</span></button>
                                    </div>

                                    {replyingTo === post._id && (
                                        <form onSubmit={(e) => handleAddReply(e, post._id)} className="mt-4 flex gap-2">
                                            <input
                                                type="text"
                                                value={replyContent}
                                                onChange={(e) => setReplyContent(e.target.value)}
                                                placeholder="Write a reply..."
                                                className="flex-grow p-2 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-primary-300 outline-none text-sm"
                                            />
                                            <button type="submit" className="bg-white/20 px-4 text-sm font-semibold rounded-lg hover:bg-white/30">Reply</button>
                                        </form>
                                    )}
                                    {post.replies && post.replies.length > 0 && (
                                        <div className="mt-4 space-y-3 pt-3 border-t border-white/10">
                                            {post.replies.map(reply => (
                                                <div key={reply._id} className="flex items-start space-x-3">
                                                    <div className="w-8 h-8 rounded-full bg-secondary-500/20 flex items-center justify-center font-bold text-sm flex-shrink-0">
                                                        {reply.author.username.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="bg-white/5 p-2 rounded-lg flex-1">
                                                        <p className="font-semibold text-sm">{reply.author.username}</p>
                                                        <p className="text-primary-100 text-sm">{reply.content}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                           </div>
                        </div>
                    ))}
                </div>

                <aside className="space-y-6">
                    <div className="glass-effect rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center"><UserGroupIcon className="h-5 w-5 mr-2" /> Study Groups</h3>
                        <p className="text-primary-200 text-sm">Study group features are coming soon!</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Community;