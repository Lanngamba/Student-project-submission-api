const ProjectSubmission = require('../models/ProjectSubmission');

/**
 * POST /api/projects
 * Create a new project submission.
 */
const createProject = async (req, res, next) => {
  try {
    const project = await ProjectSubmission.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/projects
 * Retrieve all project submissions.
 */
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await ProjectSubmission.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Projects retrieved successfully',
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/projects/:id
 * Retrieve a single project submission by ID.
 */
const getProjectById = async (req, res, next) => {
  try {
    const project = await ProjectSubmission.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project retrieved successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/projects/:id
 * Update a complete project submission.
 */
const updateProject = async (req, res, next) => {
  try {
    const project = await ProjectSubmission.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/projects/:id/status
 * Update only the projectStatus field.
 */
const updateProjectStatus = async (req, res, next) => {
  try {
    const project = await ProjectSubmission.findByIdAndUpdate(
      req.params.id,
      { projectStatus: req.body.projectStatus },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project status updated successfully',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/projects/:id
 * Delete a project submission.
 */
const deleteProject = async (req, res, next) => {
  try {
    const project = await ProjectSubmission.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/projects/status/:status
 * Retrieve all projects with a specific status.
 */
const getProjectsByStatus = async (req, res, next) => {
  try {
    const projects = await ProjectSubmission.find({
      projectStatus: req.params.status,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: `Projects with status '${req.params.status}' retrieved successfully`,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/projects/technology/:technology
 * Retrieve all projects using a specific technology.
 */
const getProjectsByTechnology = async (req, res, next) => {
  try {
    const projects = await ProjectSubmission.find({
      technologyUsed: req.params.technology,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: `Projects using '${req.params.technology}' retrieved successfully`,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  updateProjectStatus,
  deleteProject,
  getProjectsByStatus,
  getProjectsByTechnology,
};
