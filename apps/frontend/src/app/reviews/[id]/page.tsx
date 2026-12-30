"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { api } from "@/lib/api";
import { ReviewRun } from "@/types/review";

export default function ReviewPage() {
  const params = useParams();

  const [reviewRun, setReviewRun] =
    useState<ReviewRun | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchReview =
      async () => {
        try {
          const response =
            await api.get(
              `/reviews/${params.id}`
            );

          setReviewRun(
            response.data.data
          );
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchReview();
  }, [params.id]);

  if (loading) {
    return (
      <div>
        Loading review...
      </div>
    );
  }

  if (!reviewRun) {
    return (
      <div>
        Review not found
      </div>
    );
  }

  return (
    <div>
      <h1>
        {reviewRun.owner}/
        {reviewRun.repo}
      </h1>

      <p>
        PR #
        {reviewRun.pullNumber}
      </p>

      <p>
        Status:
        {reviewRun.status}
      </p>

      <h2>Summary</h2>

      <p>
        {reviewRun.summary}
      </p>

      <h2>Reviews</h2>

      {reviewRun.reviews.map(
        (review) => (
          <div
            key={review.filename}
          >
            <h3>
              {review.filename}
            </h3>

            <pre>
              {review.review}
            </pre>
          </div>
        )
      )}
    </div>
  );
}