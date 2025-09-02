import { Router } from 'express';
import { createCourse, getAllCourses, getCourseDetails } from '../controllers/course.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const courseRouter = Router();

courseRouter.route("/").get(getAllCourses);
courseRouter.route("/:courseId").get(getCourseDetails);

// Secured routes (only instructor can create)
courseRouter.route("/create").post(auth, createCourse);

export default courseRouter;