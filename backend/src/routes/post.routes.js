import { Router } from 'express';
import { createPost, getPostsByCourse , toggleLikePost,addReplyToPost } from '../controllers/post.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const postRouter = Router();

postRouter.use(auth);

postRouter.route("/").post(createPost);
postRouter.route("/course/:courseId").get(getPostsByCourse);
postRouter.route("/:postId/like").post(toggleLikePost);
postRouter.route("/:postId/reply").post(addReplyToPost);

export default postRouter;