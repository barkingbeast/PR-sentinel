import { Router } from "express";
import githubRoutes from "./github.routes.js";
import reviewRoutes from "./review.routes.js";
import webhookRoutes from "./webhook.routes.js";

const router = Router()

router.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"PR Sentinel API"
    })
})
router.use("/github",githubRoutes);
router.use("/reviews",reviewRoutes);
router.use("/webhooks",webhookRoutes);
export default router;