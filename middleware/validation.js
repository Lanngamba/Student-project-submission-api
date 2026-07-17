const { body, param, validationResult } = require('express-validator');
const { VALID_STATUSES } = require('../models/ProjectSubmission');

const PROJECT_STATUSES = VALID_STATUSES;

/**
 * Shared field validators for create and full update operations.
 */
const projectFieldsValidation = [
  body('studentName')
    .trim()
    .notEmpty()
    .withMessage('Student name is required'),
  body('registrationNumber')
    .trim()
    .notEmpty()
    .withMessage('Registration number is required'),
  body('projectTitle')
    .trim()
    .notEmpty()
    .withMessage('Project title is required'),
  body('technologyUsed')
    .trim()
    .notEmpty()
    .withMessage('Technology used is required'),
  body('submissionDate')
    .notEmpty()
    .withMessage('Submission date is required')
    .isISO8601()
    .withMessage('Submission date must be a valid date'),
  body('projectStatus')
    .notEmpty()
    .withMessage('Project status is required')
    .isIn(PROJECT_STATUSES)
    .withMessage(
      'Project status must be one of: Pending, Submitted, Approved, Rejected'
    ),
];

/**
 * Validate request body for creating a new project submission.
 */
const validateCreateProject = projectFieldsValidation;

/**
 * Validate request body for updating a complete project submission.
 */
const validateUpdateProject = projectFieldsValidation;

/**
 * Validate request body for partial status update.
 */
const validateStatusUpdate = [
  body('projectStatus')
    .notEmpty()
    .withMessage('Project status is required')
    .isIn(PROJECT_STATUSES)
    .withMessage(
      'Project status must be one of: Pending, Submitted, Approved, Rejected'
    ),
];

/**
 * Validate MongoDB ObjectId route parameter.
 */
const validateObjectId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid project ID'),
];

/**
 * Validate status filter route parameter.
 */
const validateStatusParam = [
  param('status')
    .isIn(PROJECT_STATUSES)
    .withMessage(
      'Status must be one of: Pending, Submitted, Approved, Rejected'
    ),
];

/**
 * Validate technology route parameter.
 */
const validateTechnologyParam = [
  param('technology')
    .trim()
    .notEmpty()
    .withMessage('Technology is required'),
];

/**
 * Middleware to check express-validator results and return 400 on failure.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
    });
  }

  next();
};

module.exports = {
  validateCreateProject,
  validateUpdateProject,
  validateStatusUpdate,
  validateObjectId,
  validateStatusParam,
  validateTechnologyParam,
  handleValidationErrors,
};
