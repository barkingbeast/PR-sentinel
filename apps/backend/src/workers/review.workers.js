import { Worker } from "bullmq";
import axios from "axios";
import { ReviewRun } from "../models/reviewRun.models.js";

const connection = {
  host: "127.0.0.1",

  port: 6379,
};

try {
  const worker = new Worker(
    "review-queue",
    async (job) => {
      console.log("Processing review job");
      await ReviewRun.findByIdAndUpdate(
        job.data.reviewRunId,

        {
          status: "running",
        },
      );
      const response = await axios.post("http://localhost:8001/review", {
        owner: job.data.owner,
        repo: job.data.repo,
        pull_number: job.data.pullNumber,
      });
      await ReviewRun.findByIdAndUpdate(
        job.data.reviewRunId,

        {
          status: "completed",

          filesReviewed: result.reviews.length,

          reviews: result.reviews.map(

  (review) => ({

    filename:

      review.filename,

    patch:

      review.patch,

    findings:

      review.findings,

  })

),

          summary: result.summary,
        },
      );
      console.log("AI Service Response: ");
      console.log(response.data);
    },
    { connection },
  );

  worker.on("completed", () => {
    console.log("Review job completed");
  });

  worker.on("failed", (job, error) => {
    console.log("Review job failed");
    console.error(error);
  });
} catch (error) {
  await ReviewRun.findByIdAndUpdate(
    job.data.reviewRunId,

    {
      status: "failed",
    },
  );

  throw error;
}
