import { Router } from 'express';
import { auth } from '../middleware/auth.middleware.js';
import { getProgressSummary,getWeeklyActivity } from '../controllers/progress.controller.js';

const progressRouter = Router();
progressRouter.use(auth);

progressRouter.route("/summary").get(getProgressSummary);
progressRouter.route("/weekly-activity").get(getWeeklyActivity);

export default progressRouter;