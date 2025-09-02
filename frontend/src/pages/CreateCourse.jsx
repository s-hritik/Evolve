import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const CreateCourse = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState(0);
    const [modules, setModules] = useState([{ title: '', lessons: [{ title: '', content: '', starterCode: '', testCases: [{ input: '', expectedOutput: '' }] }] }]);

    const handleModuleChange = (index, event) => {
        const newModules = [...modules];
        newModules[index][event.target.name] = event.target.value;
        setModules(newModules);
    };

    const handleLessonChange = (modIndex, lessonIndex, event) => {
        const newModules = [...modules];
        newModules[modIndex].lessons[lessonIndex][event.target.name] = event.target.value;
        setModules(newModules);
    };

    const handleTestCaseChange = (modIndex, lessonIndex, tcIndex, event) => {
        const newModules = [...modules];
        newModules[modIndex].lessons[lessonIndex].testCases[tcIndex][event.target.name] = event.target.value;
        setModules(newModules);
    };

    const addModule = () => setModules([...modules, { title: '', lessons: [{ title: '', content: '', starterCode: '', testCases: [{ input: '', expectedOutput: '' }] }] }]);
    const addLesson = (modIndex) => {
        const newModules = [...modules];
        newModules[modIndex].lessons.push({ title: '', content: '', starterCode: '', testCases: [{ input: '', expectedOutput: '' }] });
        setModules(newModules);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadingToast = toast.loading("Creating course...");
        try {
            const response = await api.post('/courses/create', { title, description, modules, price });
            toast.dismiss(loadingToast);
            toast.success("Course created successfully!");
            navigate(`/courses/${response.data.data._id}`);
        } catch (error) {
            toast.dismiss(loadingToast);
            toast.error(error.response?.data?.message || "Failed to create course.");
        }
    };

    return (
        <div className="py-24 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Create a New Course</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="glass-effect p-6 rounded-xl">
                    <h2 className="text-2xl font-semibold mb-4">Course Details</h2>
                    <div className="space-y-4">
                        <input type="text" placeholder="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 bg-white/10 rounded-lg border border-white/20" required />
                        <textarea placeholder="Course Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-2 bg-white/10 rounded-lg border border-white/20" rows="4" required></textarea>
                        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full p-2 bg-white/10 rounded-lg border border-white/20" required />
                    </div>
                </div>

                {modules.map((module, modIndex) => (
                    <div key={modIndex} className="glass-effect p-6 rounded-xl space-y-4">
                        <h3 className="text-xl font-semibold">Module {modIndex + 1}</h3>
                        <input type="text" name="title" placeholder="Module Title" value={module.title} onChange={(e) => handleModuleChange(modIndex, e)} className="w-full p-2 bg-white/10 rounded-lg border border-white/20" required />
                        {module.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="p-4 bg-white/5 rounded-lg space-y-2 border border-white/10">
                                <h4 className="font-semibold">Lesson {lessonIndex + 1}</h4>
                                <input type="text" name="title" placeholder="Lesson Title" value={lesson.title} onChange={(e) => handleLessonChange(modIndex, lessonIndex, e)} className="w-full p-2 bg-white/10 rounded" required />
                                <textarea name="content" placeholder="Lesson Content (HTML allowed)" value={lesson.content} onChange={(e) => handleLessonChange(modIndex, lessonIndex, e)} className="w-full p-2 bg-white/10 rounded" rows="3" required></textarea>
                                <textarea name="starterCode" placeholder="Starter Code" value={lesson.starterCode} onChange={(e) => handleLessonChange(modIndex, lessonIndex, e)} className="w-full p-2 bg-white/10 rounded font-mono" rows="3"></textarea>
                                <div>
                                    <h5 className="text-sm font-semibold mt-2">Test Case</h5>
                                    <textarea name="expectedOutput" placeholder="Expected Output" value={lesson.testCases[0].expectedOutput} onChange={(e) => handleTestCaseChange(modIndex, lessonIndex, 0, e)} className="w-full p-2 bg-white/10 rounded font-mono" rows="2" required></textarea>
                                </div>
                            </div>
                        ))}
                        <button type="button" onClick={() => addLesson(modIndex)} className="text-sm bg-white/10 px-3 py-1 rounded hover:bg-white/20">Add Lesson</button>
                    </div>
                ))}

                <div className="flex justify-between">
                    <button type="button" onClick={addModule} className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30">Add Another Module</button>
                    <button type="submit" className="bg-white text-purple-600 font-bold px-6 py-2 rounded-lg hover:bg-primary-100">Create Course</button>
                </div>
            </form>
        </div>
    );
};

export default CreateCourse;