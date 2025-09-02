import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import axios from 'axios';
import { Course } from '../models/course.model.js';
import { Enrollment } from '../models/enrollment.model.js';

const languageMap = {
    'javascript': 93,
    'python': 92,
};

const runCode = AsyncHandler(async (req, res) => {
    const { language, code, lessonId } = req.body;

    if (!language || !code) throw new ApiError(400, "Language and code are required.");
    if (!languageMap[language]) throw new ApiError(400, "Unsupported language.");

    const options = {
        method: 'POST',
        url: `${process.env.JUDGE0_API_URL}/submissions`,
        params: { base64_encoded: 'false', fields: '*' },
        headers: {
            'content-type': 'application/json',
            'X-RapidAPI-Key': process.env.JUDGE0_API_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        },
        data: { language_id: languageMap[language], source_code: code }
    };

    const submissionResponse = await axios.request(options);
    const token = submissionResponse.data.token;

    let executionResult;
    while (true) {
        const resultResponse = await axios.request({
            method: 'GET',
            url: `${process.env.JUDGE0_API_URL}/submissions/${token}`,
            params: { base64_encoded: 'false', fields: '*' },
            headers: {
                'X-RapidAPI-Key': process.env.JUDGE0_API_KEY,
                'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
            }
        });
        const statusId = resultResponse.data.status.id;
        if (statusId > 2) {
            executionResult = resultResponse.data;
            break;
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    let isCorrect = null;
    if (lessonId && executionResult.status.id === 3) {
        const course = await Course.findOne({ "modules.lessons._id": lessonId });
        if (course) {
            for (const module of course.modules) {
                const lesson = module.lessons.id(lessonId);
                if (lesson && lesson.testCases.length > 0) {
                    const expected = lesson.testCases[0].expectedOutput.trim();
                    const actual = (executionResult.stdout || "").trim();
                    isCorrect = (expected === actual);
                    if (isCorrect) {
                        const enrollment = await Enrollment.findOne({ student: req.user._id, course: course._id });
                        if (enrollment && !enrollment.completedLessons.includes(lessonId)) {
                            enrollment.completedLessons.push(lessonId);
                            let totalLessons = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
                            enrollment.progress = Math.round((enrollment.completedLessons.length / totalLessons) * 100);
                            await enrollment.save();
                        }
                    }
                    break;
                }
            }
        }
    }

    const resultPayload = { ...executionResult, isCorrect };
    return res.status(200).json(new ApiResponse(200, resultPayload, "Code executed successfully"));
});

export { runCode };