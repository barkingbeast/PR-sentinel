import { Router } from "express";

const router = Router()
import { reviewPullRequestController,getReviews,getReviewById } from "../controllers/review.controllers.js";

router.get("/pr",reviewPullRequestController);
router.get("/reviews",getReviews);
router.get("/reviews/:id",getReviewById)
export default router;