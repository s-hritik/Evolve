import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
    title: {
      type: String, 
      required: true 
    },
    content: { 
      type: String, 
      required: true 
    },
    videoUrl: { 
      type: String 
    },
    skill: { 
      type: String, 
      default: 'General' 
    },
    durationInMinutes: { 
      type: Number, 
      default: 10 
    },
    starterCode: { 
      type: String, 
      default: '' 
    },
    solution: { 
      type: String 
    },
    testCases: {
        type: [{
            input: { 
              type: String 
            },
            expectedOutput: { 
              type: String, 
              required: true 
            }
        }],
        default: []
    }
});

const moduleSchema = new mongoose.Schema({
    title: { 
      type: String, 
      required: true 
    },
    lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    rating: {
        type: Number,
        default: 0
    },
    enrolledStudents: {
        type: Number,
        default: 0
    },
    modules: [moduleSchema]
}, 
{ 
    timestamps: true 
});

export const Course = mongoose.model('Course', courseSchema);