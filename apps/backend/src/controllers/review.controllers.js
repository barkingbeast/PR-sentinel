import { reviewPR } from "../services/review.services.js";
import { ReviewRun } from "../models/reviewRun.models.js";

export const reviewPullRequestController = async(req,res)=>{
    try {
        const {owner,repo,pullNumber} = req.body;
        const result = await reviewPR(owner,repo,pullNumber);
        res.json({
            success:true,
            data:result
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"review failed"
        })
    }
}

export const getReviews = async(req,res)=>{
    try {
        const reviews = (await ReviewRun.find()).sort({createdAt:-1,});
        res.status(200).json({
            success:true,
            data:reviews
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Failed to fetch the reviews"
        })
    }
}
export const getReviewById =

  async (req, res) => {

    try {

      const review =

        await ReviewRun.findById(

          req.params.id

        );

      if (!review) {

        return res

          .status(404)

          .json({

            success: false,

            message:

              "Review not found",

          });

      }

      res.status(200).json({

        success: true,

        data: review,

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message:

          "Failed to fetch review",

      });

    }

  };