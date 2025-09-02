import { Router } from 'express';
import { runCode } from '../controllers/execution.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const executionRouter = Router();

executionRouter.route("/run").post(auth, runCode);

export default executionRouter;