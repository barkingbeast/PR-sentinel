import { Router } from "express";
import {
  getUser,
  getRepo,
  getRepoPullRequests,
  getPullRequestFilesController,
} from "../controllers/github.controllers.js";

const router = Router();

router.get("/status", (req, res) => {
  res.json({
    success: true,
    message: "Github module working",
  });
});

router.get("/user/:username", getUser);
router.get("/repo/:owner/:repo", getRepo);
router.get("/repo/:owner/:repo/pulls", getRepoPullRequests);
router.get("/repo/:owner/:repo/pulls/:pullNumber/files",getPullRequestFilesController);
export default router;
