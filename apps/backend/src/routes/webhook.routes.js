import { Router } from "express";
import { githubWebhook } from "../controllers/webhook.controllers.js";
const router = Router()

router.post("/github",githubWebhook);
export default router;