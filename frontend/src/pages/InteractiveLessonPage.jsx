import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const InteractiveLessonPage = () => {
    const { courseId, lessonId } = useParams();
    const [lesson, setLesson] = useState(null);
    const [code, setCode] = useState('');
    const [output, setOutput] = useState(null);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        const fetchLessonData = async () => {
            try {
                const response = await api.get(`/courses/${courseId}`);
                const course = response.data.data;
                for (const module of course.modules) {
                    const foundLesson = module.lessons.find(l => l._id === lessonId);
                    if (foundLesson) {
                        setLesson(foundLesson);
                        setCode(foundLesson.starterCode || '');
                        break;
                    }
                }
            } catch (error) {
                toast.error("Failed to load lesson.");
            }
        };
        fetchLessonData();
    }, [courseId, lessonId]);

    const handleRunCode = async () => {
        setIsRunning(true);
        setOutput(null);
        try {
            const response = await api.post('/execution/run', {
                language: 'javascript',
                code,
                lessonId,
            });
            setOutput(response.data.data);
            if (response.data.data.isCorrect) {
                toast.success("Correct! Well done.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error executing code.");
            setOutput(error.response?.data || { stderr: "An unknown error occurred." });
        } finally {
            setIsRunning(false);
        }
    };

    if (!lesson) return <div className="text-center pt-32">Loading lesson...</div>;

    return (
        <div className="grid lg:grid-cols-2 gap-4 h-[calc(100vh-4rem)] pt-20 pb-4">
            <div className="glass-effect rounded-xl p-6 overflow-y-auto">
                <h1 className="text-2xl font-bold mb-4">{lesson.title}</h1>
                <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: lesson.content }} />
            </div>

            <div className="flex flex-col gap-4 h-full">
                <div className="flex-grow h-1/2">
                    <Editor
                        height="100%"
                        theme="vs-dark"
                        language="javascript"
                        value={code}
                        onChange={(value) => setCode(value)}
                        options={{ minimap: { enabled: false } }}
                    />
                </div>
                <div className="flex-shrink-0">
                    <button onClick={handleRunCode} disabled={isRunning} className="w-full bg-white text-purple-600 font-semibold py-2 rounded-lg hover:bg-primary-100 disabled:bg-gray-400">
                        {isRunning ? 'Running...' : 'Run Code'}
                    </button>
                </div>
                <div className="glass-effect rounded-xl p-4 flex-grow h-1/2 overflow-y-auto font-mono text-sm">
                    <h3 className="font-sans font-bold mb-2 text-lg">Output</h3>
                    {output ? (
                        <div>
                            {output.isCorrect !== null && (
                                <p className={`mb-2 font-bold ${output.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                                    Test Case: {output.isCorrect ? 'Passed ✅' : 'Failed ❌'}
                                </p>
                            )}
                            <pre className="whitespace-pre-wrap text-white">{output.stdout || ''}</pre>
                            <pre className="whitespace-pre-wrap text-red-400">{output.stderr || output.compile_output || ''}</pre>
                        </div>
                    ) : (
                        <p className="text-gray-400">Run your code to see the output here.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InteractiveLessonPage;