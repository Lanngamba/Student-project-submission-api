const mongoose = require('mongoose');

const VALID_STATUSES = ['Pending', 'Submitted', 'Approved', 'Rejected'];

const projectSubmissionSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    registrationNumber: {
      type: String,
      required: [true, 'Registration number is required'],
      unique: true,
      trim: true,
    },
    projectTitle: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    technologyUsed: {
      type: String,
      required: [true, 'Technology used is required'],
      trim: true,
    },
    submissionDate: {
      type: Date,
      required: [true, 'Submission date is required'],
    },
    projectStatus: {
      type: String,
      required: [true, 'Project status is required'],
      enum: {
        values: VALID_STATUSES,
        message: 'Project status must be one of: Pending, Submitted, Approved, Rejected',
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('ProjectSubmission', projectSubmissionSchema);
module.exports.VALID_STATUSES = VALID_STATUSES;
