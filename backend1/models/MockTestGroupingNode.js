const mongoose = require("mongoose");

const mockTestGroupingNodeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  displayName: {
    type: String,
    required: true
  },
  nodeType: {
    type: String,
    required: true,
    enum: ['PYP_EXAM', 'PYP_YEAR', 'PYP_PAPER', 'TOPIC_SUBJECT', 'TOPIC_CATEGORY', 'SESSIONAL_YEAR', 'MODULE'],
    default: 'PYP_EXAM'
  },
  // Hierarchical relationship
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestGroupingNode",
    default: null
  },
  // Reference to collection
  collectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestCollection",
    default: null
  },
  // Associated tests
  tests: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTest"
  }],
  // Metadata for navigation
  metadata: {
    exam: { type: String }, // CAT, SNAP, XNAT, ZAT
    year: { type: String }, // 2025, 2024
    paper: { type: String }, // 2025A, 2025B
    subject: { type: String }, // Verbal, LRDI, Quant
    topic: { type: String }, // Grammar, RC, Geometry
    batchYear: { type: String }, // For sessional tests
    moduleId: { type: String }, // For module tests
    path: { type: String } // Full hierarchical path
  },
  order: {
    type: Number,
    default: 0
  },
  icon: {
    type: String,
    default: ""
  },
  published: {
    type: Boolean,
    default: true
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
mockTestGroupingNodeSchema.index({ parentId: 1 });
mockTestGroupingNodeSchema.index({ nodeType: 1 });
mockTestGroupingNodeSchema.index({ collectionId: 1 });
mockTestGroupingNodeSchema.index({ 'metadata.exam': 1, 'metadata.year': 1 });

module.exports = mongoose.model("MockTestGroupingNode", mockTestGroupingNodeSchema);
