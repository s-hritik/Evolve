import { AsyncHandler } from '../utils/AsyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Post } from '../models/post.model.js';

const createPost = AsyncHandler(async (req, res) => {
    const { title, content, courseId, tags } = req.body;
    const author = req.user._id;

    const post = await Post.create({ title, content, course: courseId, tags, author });
    return res.status(201).json(new ApiResponse(201, post, "Post created successfully"));
});

const getPostsByCourse = AsyncHandler(async (req, res) => {
    const { courseId } = req.params;
    const posts = await Post.find({ course: courseId })
        .sort({ createdAt: -1 })
        .populate("author", "username")
        .populate({
            path: 'replies.author',
            select: 'username'
        });

    return res.status(200).json(new ApiResponse(200, posts, "Posts fetched successfully"));
});

const toggleLikePost = AsyncHandler(async (req, res) => {
    const { postId } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) throw new ApiError(404, "Post not found");

    const likeIndex = post.likes.indexOf(userId);

    if (likeIndex > -1) {
        post.likes.splice(likeIndex, 1);
    } else {
        post.likes.push(userId);
    }

    await post.save();
    return res.status(200).json(new ApiResponse(200, post, "Like status toggled"));
});

const addReplyToPost = AsyncHandler(async (req, res) => {
    const { postId } = req.params;
    const { content } = req.body;
    const author = req.user._id;

    if (!content) throw new ApiError(400, "Reply content is required");

    const post = await Post.findById(postId);
    if (!post) throw new ApiError(404, "Post not found");

    post.replies.push({ author, content });

    await post.save();
    await post.populate('replies.author', 'username');
    return res.status(201).json(new ApiResponse(201, post, "Reply added successfully"));
});

export { createPost, getPostsByCourse, toggleLikePost, addReplyToPost };