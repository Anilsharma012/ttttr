const mongoose = require("mongoose");

const mockTestSeriesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  category: {
    type: String,
    required: true,
    enum: ['CAT', 'XAT', 'SNAP', 'NMAT', 'IIFT', 'Other'],
    default: 'Other'
  },
  totalTests: {
    type: Number,
    default: 0
  },
  freeTests: {
    type: Number,
    default: 0
  },
  price: {
    type: Number,
    default: 0
  },
  validity: {
    type: Number,
    default: 365 // days
  },
  published: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String
  }],
  thumbnail: {
    type: String,
    default: ""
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

module.exports = mongoose.model("MockTestSeries", mockTestSeriesSchema);
