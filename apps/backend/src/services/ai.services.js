import {GoogleGenAI} from "@google/genai"

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
})


export const reviewFileDiff = async(fileName, patchContent)=>{
    const prompt = `

You are a senior software engineer.

Review the following file diff.

File:

${fileName}

Focus on:

- Bugs

- Security issues

- Performance issues

- Maintainability concerns

If no issues are found,

say "No significant issues found."

Diff:

${patchContent}

`;
const response = await ai.models.generateContent({
    model:'gemini-2.5-flash',
    contents:prompt,
})
return response.text;
}