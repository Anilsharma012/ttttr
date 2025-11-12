const mongoose = require("mongoose");

const mockTestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  testType: {
    type: String,
    required: true,
    enum: ['PYP', 'FULL', 'SERIES', 'MODULE', 'SESSIONAL'],
    default: 'SERIES'
  },
  // Hierarchical grouping
  collectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestCollection",
    default: null
  },
  seriesId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestSeries",
    default: null
  },
  // For PYP (Previous Year Papers)
  metadata: {
    exam: { type: String }, // CAT, SNAP, XNAT, ZAT
    year: { type: String }, // 2025, 2024
    paper: { type: String }, // 2025A, 2025B
    subject: { type: String }, // Verbal, LRDI, Quant
    topic: { type: String }, // Grammar, RC, etc.
    moduleId: { type: String }, // For MODULE type
    batchYear: { type: String } // For SESSIONAL type
  },
  testNumber: {
    type: Number,
    default: 1
  },
  duration: {
    type: Number,
    required: true,
    default: 120 // minutes
  },
  totalQuestions: {
    type: Number,
    default: 0
  },
  totalMarks: {
    type: Number,
    default: 0
  },
  sections: [{
    name: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      required: true
    },
    totalQuestions: {
      type: Number,
      required: true
    },
    totalMarks: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      default: ""
    }
  }],
  instructions: {
    type: String,
    default: ""
  },
  isFree: {
    type: Boolean,
    default: false
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  },
  published: {
    type: Boolean,
    default: false
  },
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

// Indexes for efficient querying
mockTestSchema.index({ testType: 1, 'metadata.exam': 1, 'metadata.year': 1 });
mockTestSchema.index({ testType: 1, 'metadata.exam': 1, 'metadata.year': 1, 'metadata.paper': 1 }); // PYP specific
mockTestSchema.index({ testType: 1, 'metadata.subject': 1, 'metadata.topic': 1 }); // Topic-wise
mockTestSchema.index({ testType: 1, 'metadata.batchYear': 1 }); // SESSIONAL
mockTestSchema.index({ testType: 1, 'metadata.moduleId': 1 }); // MODULE
mockTestSchema.index({ seriesId: 1 });
mockTestSchema.index({ collectionId: 1 });
mockTestSchema.index({ published: 1, testType: 1 });

// Validation hook to ensure required metadata fields based on testType
mockTestSchema.pre('save', function(next) {
  const test = this;
  
  // Ensure metadata object exists
  if (!test.metadata) {
    test.metadata = {};
  }
  
  // Validation rules based on testType
  if (test.testType === 'PYP') {
    if (!test.metadata.exam || !test.metadata.year || !test.metadata.paper) {
      return next(new Error('PYP tests require exam, year, and paper in metadata'));
    }
  } else if (test.testType === 'SESSIONAL') {
    if (!test.metadata.batchYear) {
      return next(new Error('SESSIONAL tests require batchYear in metadata'));
    }
  } else if (test.testType === 'MODULE') {
    if (!test.metadata.moduleId) {
      return next(new Error('MODULE tests require moduleId in metadata'));
    }
  } else if (test.testType === 'SERIES') {
    if (!test.seriesId) {
      return next(new Error('SERIES tests require seriesId'));
    }
  }
  
  next();
});

module.exports = mongoose.model("MockTest", mockTestSchema);
