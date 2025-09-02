import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Enrollment } from '../models/enrollment.model.js';
import { Course } from '../models/course.model.js';

const enrollInCourse = AsyncHandler(async (req, res) => {
    const { courseId } = req.params;
    const studentId = req.user._id;

    const course = await Course.findById(courseId);
    if (!course) {
        throw new ApiError(404, "Course not found");
    }

    const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
    if (existingEnrollment) {
        throw new ApiError(409, "You are already enrolled in this course");
    }

    const newEnrollment = await Enrollment.create({
        student: studentId,
        course: courseId,
    });

    course.enrolledStudents += 1;
    await course.save({ validateBeforeSave: false });

    return res.status(201).json(new ApiResponse(201, newEnrollment, "Successfully enrolled in the course"));
});

const getMyEnrolledCourses = AsyncHandler(async (req, res) => {
    const studentId = req.user._id;

    const enrollments = await Enrollment.find({ student: studentId })
        .populate({
            path: 'course',
            populate: {
                path: 'instructor',
                select: 'username'
            }
        });

    if (!enrollments) {
        return res.status(200).json(new ApiResponse(200, [], "You are not enrolled in any courses yet."));
    }

    return res.status(200).json(new ApiResponse(200, enrollments, "Enrolled courses fetched successfully"));
});

export { enrollInCourse, getMyEnrolledCourses };