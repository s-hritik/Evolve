import { Router } from 'express';
import { registerUser, loginUser, logoutUser, refreshAccessToken, getCurrentUser, getDashboardStats } from '../controllers/user.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const userRouter = Router();

userRouter.route("/register").post(registerUser);
userRouter.route("/login").post(loginUser);
userRouter.route("/refresh-token").post(refreshAccessToken);

userRouter.route("/logout").post(auth, logoutUser);
userRouter.route("/me").get(auth, getCurrentUser);
userRouter.route("/dashboard-stats").get(auth, getDashboardStats);

export default userRouter;