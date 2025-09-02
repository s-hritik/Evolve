import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    type: {
        type: String,
        enum: ['Document', 'Video', 'Code'],
        required: true,
    },
    fileUrl: { 
        type: String, 
        required: true 
    },
}, 
{ timestamps: true });

export const Resource = mongoose.model('Resource', resourceSchema);