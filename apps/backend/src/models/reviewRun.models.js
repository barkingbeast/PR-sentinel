import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },

    patch: {
      type: String,
      required: true,
    },

    review: {
      type: String,
      required: true,
    },
  },

  { _id: false }
);

const reviewRunSchema =
  new mongoose.Schema(
    {
      owner: {
        type: String,
        required: true,
      },

      repo: {
        type: String,
        required: true,
      },

      pullNumber: {
        type: Number,
        required: true,
      },

      status: {
        type: String,

        enum: [
          "queued",
          "running",
          "completed",
          "failed",
        ],

        default: "queued",
      },

      filesReviewed: {
        type: Number,
        default: 0,
      },
      proposed_fix:{
        type:String
      },
      approval_status: {

  type: String,

  enum: [

    "pending",

    "approved",

    "rejected"

  ],

  default: "pending"

},

      reviews: [reviewSchema],

      summary: {
        type: String,
        default: "",
      },
    },

    {
      timestamps: true,
    }
  );

export const ReviewRun =
  mongoose.model(
    "ReviewRun",
    reviewRunSchema
  );