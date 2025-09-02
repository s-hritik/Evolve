import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Enrollment } from '../models/enrollment.model.js';
import { Course } from '../models/course.model.js';

const getProgressSummary = AsyncHandler(async (req, res) => {
    const userId = req.user._id;

    const enrollments = await Enrollment.find({ student: userId })
        .populate({
            path: 'course',
            select: 'modules',
            populate: {
                path: 'modules.lessons',
                select: 'skill'
            }
        });

    const skillCounts = { completed: {}, total: {} };

    const allCourses = await Course.find({}).select('modules.lessons.skill');
    allCourses.forEach(course => {
        course.modules.forEach(module => {
            module.lessons.forEach(lesson => {
                const skill = lesson.skill || 'General';
                skillCounts.total[skill] = (skillCounts.total[skill] || 0) + 1;
            });
        });
    });

    enrollments.forEach(enrollment => {
        enrollment.course.modules.forEach(module => {
            module.lessons.forEach(lesson => {
                if (enrollment.completedLessons.includes(lesson._id)) {
                    const skill = lesson.skill || 'General';
                    skillCounts.completed[skill] = (skillCounts.completed[skill] || 0) + 1;
                }
            });
        });
    });

    const skillProgress = Object.keys(skillCounts.total).map(skill => ({
        skill,
        level: Math.round((skillCounts.completed[skill] || 0) / skillCounts.total[skill] * 100)
    }));

    const achievements = [
        { title: 'First Course Completed', date: '2025-01-15', icon: 'AcademicCapIcon' },
        { title: '7-Day Learning Streak', date: '2025-01-22', icon: 'FireIcon' },
    ];

    const summary = {
        skillProgress,
        achievements,
        streak: 23,
    };

    return res.status(200).json(new ApiResponse(200, summary, "Progress summary fetched."));
});

const getWeeklyActivity = AsyncHandler(async (req, res) => {
    const weeklyData = [
        { day: 'Mon', hours: 2.5 }, { day: 'Tue', hours: 1.8 }, { day: 'Wed', hours: 3.2 },
        { day: 'Thu', hours: 2.1 }, { day: 'Fri', hours: 4.0 }, { day: 'Sat', hours: 1.5 },
        { day: 'Sun', hours: 2.8 },
    ];
    return res.status(200).json(new ApiResponse(200, weeklyData, "Weekly activity fetched."));
});

export { getProgressSummary, getWeeklyActivity };