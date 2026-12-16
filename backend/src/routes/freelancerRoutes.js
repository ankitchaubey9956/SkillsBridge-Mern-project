import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asycnHandler from "../utils/asyncHandler.js";
import {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers,
  getMyApplication,
} from "../controllers/freelancerControllers.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";
import upload from "../config/upload.js";

const router = express.Router();
router.post(
  "/active",
  asycnHandler(authMiddleware),
  asycnHandler(roleCheckMiddleware("client")),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asycnHandler(activeFreelancer),
);

router.get("/", asycnHandler(getAllFreelancers));

router.get(
  "/my-applications",
  asycnHandler(authMiddleware),
  asycnHandler(roleCheckMiddleware("freelancer")),
  asycnHandler(getMyApplication),
);

router.get("/:id", asycnHandler(getFreelancerProfile));

export default router;
