import { reviewQueue } from "../queues/review.queues.js";
import { ReviewRun } from "../models/reviewRun.models.js";
export const githubWebhook = async (req, res) => {
  try {
    const { action, repository, pull_request } = req.body;
    const webhookData = {
      action,
      owner: repository?.owner?.login,
      repo: repository?.name,
      pullNumber: pull_request?.number,
    };

    if (action === "opened") {
      const reviewRun = await ReviewRun.create({
        owner: webhookData.owner,

        repo: webhookData.repo,

        pullNumber: webhookData.pullNumber,

        status: "queued",
      });
      await reviewQueue.add(
        "review-pr",

        {
          ...webhookData,

          reviewRunId: reviewRun._id.toString(),
        },
      );
      console.log("Job Queued");
    }
    console.log("processed Webhook", webhookData);
    res.status(200).json({
      success: true,
      data: webhookData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
