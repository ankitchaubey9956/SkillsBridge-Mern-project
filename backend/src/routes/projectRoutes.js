import express, { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";
import {
  createProject,
  updateProject,
  deleteProject,
  getClientProject,
  getAllProject,
  getProjectDetails,
  applyProject,
} from "../controllers/projectControllers.js";
const router = express.Router();
router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));
router.put("/", asyncHandler(authMiddleware), asyncHandler(updateProject));
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getClientProject),
);
router.get("/", asyncHandler(getAllProject));
router.get("/", asyncHandler(getAllProject));
router.get("/:projectId", asyncHandler(getProjectDetails));
router.post(
  "/apply",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(applyProject),
);
export default router;
