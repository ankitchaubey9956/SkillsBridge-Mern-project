import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js";
import asycnHandler from "../utils/asyncHandler.js"
import{
    activeFreelancer,
    getFreelancerProfile,
} from "../controllers/freelancerControllers.js";

const router = express.Router();
router.post("/active", asycnHandler(authMiddleware), asycnHandler(activeFreelancer),
);
router.get("/:id", asycnHandler( getFreelancerProfile));

export default router;