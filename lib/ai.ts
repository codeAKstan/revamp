import OpenAI from "openai";

export function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "mock-key",
  });
}

export async function generateResume(data: any) {
  const openai = getOpenAIClient();
  const prompt = `
    Generate a professional resume in JSON format based on the following user-provided data.
    The response should follow this structure:
    {
      "personalInfo": {
        "fullName": "...",
        "email": "...",
        "phone": "...",
        "location": "...",
        "targetRole": "..."
      },
      "summary": "...",
      "experience": [
        {
          "jobTitle": "...",
          "companyName": "...",
          "location": "...",
          "startDate": "...",
          "endDate": "...",
          "isCurrent": boolean,
          "description": "..."
        }
      ],
      "education": [
        {
          "school": "...",
          "degree": "...",
          "fieldOfStudy": "...",
          "startDate": "...",
          "endDate": "...",
          "description": "..."
        }
      ],
      "skills": [
        { "name": "...", "level": "..." }
      ],
      "projects": [
        { "title": "...", "description": "...", "link": "..." }
      ],
      "score": number (0-100),
      "suggestions": [
        { "type": "Impact High" | "ATS Optimization" | "Quick Improvement", "title": "...", "description": "...", "suggestedChange": "..." }
      ]
    }

    User Data:
    ${JSON.stringify(data, null, 2)}
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a world-class professional resume architect. Always return structured JSON." },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}

export async function revampResume(text: string, targetRole: string, improvementGoals: string) {
  const openai = getOpenAIClient();
  const prompt = `
    Improve the following resume text based on the target role: ${targetRole} and goals: ${improvementGoals}.
    Original Text: ${text}
    Return the improved resume in a structured JSON format with the following structure:
    {
      "personalInfo": {
        "fullName": "...",
        "email": "...",
        "phone": "...",
        "location": "...",
        "targetRole": "..."
      },
      "summary": "...",
      "experience": [
        {
          "jobTitle": "...",
          "companyName": "...",
          "location": "...",
          "startDate": "...",
          "endDate": "...",
          "isCurrent": boolean,
          "description": "..."
        }
      ],
      "education": [
        {
          "school": "...",
          "degree": "...",
          "fieldOfStudy": "...",
          "startDate": "...",
          "endDate": "...",
          "description": "..."
        }
      ],
      "skills": [
        { "name": "...", "level": "..." }
      ],
      "projects": [
        { "title": "...", "description": "...", "link": "..." }
      ],
      "score": number (0-100),
      "suggestions": [
        { "type": "Impact High" | "ATS Optimization" | "Quick Improvement", "title": "...", "description": "...", "suggestedChange": "..." }
      ]
    }
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a world-class professional resume architect. Always return structured JSON." },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}
