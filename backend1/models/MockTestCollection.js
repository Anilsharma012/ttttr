const mongoose = require("mongoose");

const mockTestCollectionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  collectionType: {
    type: String,
    required: true,
    enum: ['EXAM', 'SUBJECT', 'YEAR', 'TOPIC', 'PAPER', 'SESSIONAL_YEAR'],
    default: 'EXAM'
  },
  // Hierarchical relationship
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MockTestCollection",
    default: null
  },
  // Metadata for categorization
  metadata: {
    exam: { type: String }, // CAT, SNAP, etc.
    year: { type: String }, // 2025, 2024
    paper: { type: String }, // 2025A, 2025B
    subject: { type: String }, // Verbal, LRDI, Quant
    topic: { type: String }, // Grammar, RC, etc.
    batchYear: { type: String }, // For sessional tests
    level: { type: Number, default: 0 } // Depth in hierarchy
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
mockTestCollectionSchema.index({ parentId: 1 });
mockTestCollectionSchema.index({ collectionType: 1 });
mockTestCollectionSchema.index({ 'metadata.exam': 1 });
mockTestCollectionSchema.index({ 'metadata.exam': 1, 'metadata.year': 1 });
mockTestCollectionSchema.index({ 'metadata.exam': 1, 'metadata.year': 1, 'metadata.paper': 1 });
mockTestCollectionSchema.index({ 'metadata.subject': 1 });
mockTestCollectionSchema.index({ 'metadata.batchYear': 1 });
mockTestCollectionSchema.index({ published: 1, collectionType: 1 });

// Validation hook to ensure required metadata based on collectionType
mockTestCollectionSchema.pre('save', function(next) {
  const collection = this;
  
  // Ensure metadata object exists
  if (!collection.metadata) {
    collection.metadata = {};
  }
  
  if (collection.collectionType === 'EXAM' && !collection.metadata.exam) {
    return next(new Error('EXAM collections require exam in metadata'));
  } else if (collection.collectionType === 'YEAR' && !collection.metadata.year) {
    return next(new Error('YEAR collections require year in metadata'));
  } else if (collection.collectionType === 'PAPER' && (!collection.metadata.exam || !collection.metadata.year || !collection.metadata.paper)) {
    return next(new Error('PAPER collections require exam, year, and paper in metadata'));
  } else if (collection.collectionType === 'SUBJECT' && !collection.metadata.subject) {
    return next(new Error('SUBJECT collections require subject in metadata'));
  } else if (collection.collectionType === 'TOPIC' && !collection.metadata.topic) {
    return next(new Error('TOPIC collections require topic in metadata'));
  } else if (collection.collectionType === 'SESSIONAL_YEAR' && !collection.metadata.batchYear) {
    return next(new Error('SESSIONAL_YEAR collections require batchYear in metadata'));
  }
  
  next();
});

module.exports = mongoose.model("MockTestCollection", mockTestCollectionSchema);
