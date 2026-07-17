const express = require('express');
const router = express.Router();

const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  updateProjectStatus,
  deleteProject,
  getProjectsByStatus,
  getProjectsByTechnology,
} = require('../controllers/projectController');

const {
  validateCreateProject,
  validateUpdateProject,
  validateStatusUpdate,
  validateObjectId,
  validateStatusParam,
  validateTechnologyParam,
  handleValidationErrors,
} = require('../middleware/validation');

// Specific routes must be defined before parameterized /:id routes
router.get(
  '/status/:status',
  validateStatusParam,
  handleValidationErrors,
  getProjectsByStatus
);

router.get(
  '/technology/:technology',
  validateTechnologyParam,
  handleValidationErrors,
  getProjectsByTechnology
);

router.post(
  '/',
  validateCreateProject,
  handleValidationErrors,
  createProject
);

router.get('/', getAllProjects);

router.get(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  getProjectById
);

router.put(
  '/:id',
  validateObjectId,
  validateUpdateProject,
  handleValidationErrors,
  updateProject
);

router.patch(
  '/:id/status',
  validateObjectId,
  validateStatusUpdate,
  handleValidationErrors,
  updateProjectStatus
);

router.delete(
  '/:id',
  validateObjectId,
  handleValidationErrors,
  deleteProject
);

module.exports = router;
