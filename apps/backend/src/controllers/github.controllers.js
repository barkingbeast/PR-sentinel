import { getGithubUser, getRepository,getPullRequests,getPullRequestFiles } from "../services/github.services.js";
export const getUser = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await getGithubUser(username);
    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(error?.status || 500).json({
      success: false,
      message: error?.message || "Failed to fetch github user",
    });
  }
};

export const getRepo = async(req,res)=>{
    try {
        const {owner,repo} = req.params;
        const repository = await getRepository(owner,repo);
        res.json({
            success:true,
            data: repository,
        })
    } catch (error) {
        console.log(error);
        res.json({
            success:false,
            message:error.message
        })
    }
}

export const getRepoPullRequests = async(req,res)=>{
    try {
        const {owner,repo} = req.params;
        const pullRequests = await getPullRequests(owner,repo);
        res.json({
            success:true,
            count:pullRequests.length,
            data:pullRequests

        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
export const getPullRequestFilesController = async(req,res)=>{
    try {
        const {owner,repo,pullNumber} = req.params;
        const files = await getPullRequestFiles(owner,repo,pullNumber);
        res.json({
            success:true,
            count:files.length,
            data:files
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}