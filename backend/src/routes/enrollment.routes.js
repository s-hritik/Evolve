import { Router } from 'express';
import { enrollInCourse, getMyEnrolledCourses } from '../controllers/enrollment.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const enrollmentRouter = Router();

enrollmentRouter.use(auth);

enrollmentRouter.route("/my-courses").get(getMyEnrolledCourses);
enrollmentRouter.route("/:courseId/enroll").post(enrollInCourse);

export default enrollmentRouter;