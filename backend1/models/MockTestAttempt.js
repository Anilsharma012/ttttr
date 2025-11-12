const mongoose = require("mongoose");

const mockTestAttemptSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  testId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTest",
    required: true
  },
  seriesId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestSeries",
    default: null
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    default: null
  },
  responses: [{
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MockTestQuestion",
      required: true
    },
    section: {
      type: String,
      required: true
    },
    selectedAnswer: {
      type: mongoose.Schema.Types.Mixed // Can be single answer or array
    },
    isMarkedForReview: {
      type: Boolean,
      default: false
    },
    timeTaken: {
      type: Number, // seconds
      default: 0
    },
    isVisited: {
      type: Boolean,
      default: false
    }
  }],
  sectionTiming: [{
    sectionName: { type: String, required: true },
    timeSpent: { type: Number, default: 0 } // seconds
  }],
  score: {
    total: { type: Number, default: 0 },
    correct: { type: Number, default: 0 },
    incorrect: { type: Number, default: 0 },
    unattempted: { type: Number, default: 0 },
    sectionWise: [{
      section: { type: String },
      score: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
      incorrect: { type: Number, default: 0 },
      unattempted: { type: Number, default: 0 }
    }]
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  submittedAt: {
    type: Date,
    default: null
  },
  percentile: {
    type: Number,
    default: null
  },
  rank: {
    type: Number,
    default: null
  }
}, { timestamps: true });

// Indexes for efficient querying
mockTestAttemptSchema.index({ studentId: 1, testId: 1 });
mockTestAttemptSchema.index({ testId: 1, isCompleted: 1 });
mockTestAttemptSchema.index({ seriesId: 1, studentId: 1 });

module.exports = mongoose.model("MockTestAttempt", mockTestAttemptSchema);
