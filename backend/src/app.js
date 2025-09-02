import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(cookieParser());

import userRouter from './routes/user.routes.js';
import courseRouter from './routes/course.routes.js';
import executionRouter from './routes/execution.routes.js';
import enrollmentRouter from './routes/enrollment.routes.js';
import postRouter from './routes/post.routes.js';
import resourceRouter from './routes/resource.routes.js';
import progressRouter from './routes/progress.routes.js';

app.use("/api/v1/users", userRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/execution", executionRouter);
app.use("/api/v1/enroll", enrollmentRouter);
app.use("/api/v1/posts", postRouter);
app.use("/api/v1/resources", resourceRouter);
app.use("/api/v1/progress", progressRouter);

export { app };