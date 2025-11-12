const mongoose = require("mongoose");

const mockTestQuestionSchema = new mongoose.Schema({
  testId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTest",
    required: true
  },
  section: {
    type: String,
    required: true
  },
  questionText: {
    type: String,
    required: true
  },
  questionType: {
    type: String,
    enum: ['MCQ', 'MSQ', 'Integer', 'Subjective'],
    default: 'MCQ'
  },
  topic: {
    type: String,
    default: ""
  },
  passage: {
    type: String,
    default: ""
  },
  images: [{
    type: String
  }],
  options: [{
    text: { type: String, required: true },
    image: { type: String, default: "" }
  }],
  correctAnswer: {
    type: mongoose.Schema.Types.Mixed, // Can be single answer or array for MSQ
    required: true
  },
  explanation: {
    type: String,
    default: ""
  },
  marks: {
    positive: { type: Number, default: 3 },
    negative: { type: Number, default: -1 }
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  tags: [{
    type: String
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Index for efficient querying
mockTestQuestionSchema.index({ testId: 1 });
mockTestQuestionSchema.index({ section: 1, testId: 1 });

module.exports = mongoose.model("MockTestQuestion", mockTestQuestionSchema);
