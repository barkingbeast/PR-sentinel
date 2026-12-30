"use client";

import { useEffect, useState } from "react";

import { api } from "@/lib/api";

import { ReviewRun } from "@/types/review";

export default function Home() {
  const [reviews, setReviews] =
    useState<ReviewRun[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchReviews =
      async () => {
        try {
          const response =
            await api.get(
              "/reviews"
            );

          setReviews(
            response.data.data
          );
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchReviews();
  }, []);

  if (loading) {
    return (
      <div>
        Loading reviews...
      </div>
    );
  }

  return (
    <div>
      <h1>
        PR Sentinel Dashboard
      </h1>

      {reviews.map(
        (review) => (
          <div
            key={review._id}
          >
            <h2>
              {review.owner}/
              {review.repo}
            </h2>

            <p>
              PR #
              {
                review.pullNumber
              }
            </p>

            <p>
              Status:
              {
                review.status
              }
            </p>
          </div>
        )
      )}
    </div>
  );
}