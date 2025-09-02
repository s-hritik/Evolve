import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Course } from '../models/course.model.js';

const createCourse = AsyncHandler(async (req, res) => {
    if (req.user.role !== 'instructor') {
        throw new ApiError(403, "Only instructors can create courses.");
    }

    const { title, description, modules, price } = req.body;
    const course = await Course.create({
        title,
        description,
        price,
        instructor: req.user._id,
        modules
    });

    return res.status(201).json(new ApiResponse(201, course, "Course created successfully"));
});

const getAllCourses = AsyncHandler(async (req, res) => {
    const courses = await Course.find({}).populate("instructor", "username");
    return res.status(200).json(new ApiResponse(200, courses, "Courses fetched successfully"));
});

const getCourseDetails = AsyncHandler(async (req, res) => {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("instructor", "username");

    if (!course) {
        throw new ApiError(404, "Course not found");
    }

    return res.status(200).json(new ApiResponse(200, course, "Course details fetched successfully"));
});

export { createCourse, getAllCourses, getCourseDetails };