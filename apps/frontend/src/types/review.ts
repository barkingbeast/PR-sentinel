export interface Review {
  filename: string;
  patch: string;
  review: string;
}

export interface ReviewRun {
  _id: string;

  owner: string;
  repo: string;
  pullNumber: number;

  status:
    | "queued"
    | "running"
    | "completed"
    | "failed";

  filesReviewed: number;

  reviews: Review[];

  summary: string;

  createdAt: string;
  updatedAt: string;
}