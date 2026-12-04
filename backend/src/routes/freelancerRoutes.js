import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asycnHandler from "../utils/asyncHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers
} from "../controllers/freelancerControllers.js";
import upload from "../config/upload.js";

const router = express.Router();
router.post(
  "/active",
  asycnHandler(authMiddleware),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asycnHandler(activeFreelancer),
);
router.get("/:id", asycnHandler(getFreelancerProfile));

router.get("/", asycnHandler(getAllFreelancers));

export default router;
