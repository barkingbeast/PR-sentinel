import { getPullRequestFiles } from "./github.services.js";
import { reviewFileDiff } from "./ai.services.js";

/*
 Review an entire pull request
*/
export const reviewPR = async (
  owner,
  repo,
  pullNumber
) => {
  /*
   Fetch changed files
  */
  const files = await getPullRequestFiles(
    owner,
    repo,
    pullNumber
  );

  /*
   Keep only files that contain diffs
  */
  const reviewableFiles = files.filter(
    (file) => file.patch
  );

  /*
   Store findings per file
  */

  /*
   Review files one by one
  */
  const fileReviews = await Promise.all(
    reviewableFiles.map(async (file) =>{
        const review = await reviewFileDiff(file.filename,file.patch);
        return {
            fileName:file.filename,
            review
        }
    })
  )


  /*
   Create a simple summary
  */
  const summary = `
Reviewed ${fileReviews.length} files.
Generated AI findings for each file.
`;

  return {
    filesReviewed: fileReviews.length,
    fileReviews,
    summary,
  };
};