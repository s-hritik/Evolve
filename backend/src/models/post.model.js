import mongoose from 'mongoose';

const replySchema = new mongoose.Schema({
    author: { 
        type: mongoose.Schema.Types.ObjectId, ref: 'User', 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
}, 
{ timestamps: true });

const postSchema = new mongoose.Schema({
    author: { 
        type: mongoose.Schema.Types.ObjectId, ref: 'User', 
        required: true 
    },
    course: { 
        type: mongoose.Schema.Types.ObjectId, ref: 'Course' 
    },
    title: { 
        type: String, 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    tags: [{ 
        type: String 
    }],
    replies: [replySchema],

    likes: [{ 
        type: mongoose.Schema.Types.ObjectId, ref: 'User' 
    }]
}, 
{ timestamps: true });

export const Post = mongoose.model('Post', postSchema);