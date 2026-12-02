import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
     createProject,
    updateProject,
    deleteProject,
  getClientProject,
    getAllProject,
} from "../controllers/projectControllers.js"
const router = express.Router();
router.post("/",asyncHandler(authMiddleware),asyncHandler(createProject));
router.put("/",asyncHandler(authMiddleware),asyncHandler(updateProject));
router.delete("/",asyncHandler(authMiddleware),asyncHandler(deleteProject));
router.get("/my-projects",asyncHandler(authMiddleware),asyncHandler(getClientProject));
router.get("/",asyncHandler(getAllProject))
export default router;