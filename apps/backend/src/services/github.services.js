import axios from "axios";


const githubClient = axios.create({
    baseURL:"https://api.github.com",
    headers:{
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept:"application/vnd.github+json"
    }
})

export const getGithubUser = async (username) => {
  try {
    const response = await githubClient.get(`https://api.github.com/users/${username}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getRepository = async(owner,repo)=>{
    try {
        
        const response = await githubClient.get(`/repos/${owner}/${repo}`);
        return response.data;
    } catch (error) {
        console.log(error);
    }
}


export const getPullRequests = async(owner,repo)=>{
    const response = await githubClient.get(`/repos/${owner}/${repo}/pulls`);
    return response.data;

}

export const getPullRequestFiles = async(owner,repo,pullNumber)=>{
    const response = await githubClient.get(`/repos/${owner}/${repo}/pulls/${pullNumber}/files`);
    return response.data;
}
