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

    Please use a professional tone, add impactful action verbs, and quantify achievements if possible. Ensure the tone matches the target role: ${data.personalInfo?.targetRole || 'Professional'}.
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a world-class professional resume architect. You specialize in making resumes pass through ATS filters and catch recruiter attention. Always return structured JSON only." },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}

export async function revampResume(text: string, targetRole: string, improvementGoals: string) {
  const openai = getOpenAIClient();
  const prompt = `
    Improve the following resume text based on the target role and improvement goals.
    Target Role: ${targetRole}
    Improvement Goals: ${improvementGoals}

    Original Resume Text:
    ${text}

    Return the improved resume in the exact same structured JSON format as specified below:
    {
      "personalInfo": {
        "fullName": "...",
        "email": "...",
        "phone": "...",
        "location": "...",
        "targetRole": "${targetRole}"
      },
      "summary": "...",
      "experience": [...],
      "education": [...],
      "skills": [...],
      "projects": [...],
      "score": number (0-100),
      "suggestions": [
        { "type": "Impact High" | "ATS Optimization" | "Quick Improvement", "title": "...", "description": "...", "suggestedChange": "..." }
      ]
    }
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: "You are a world-class professional resume architect. You specialize in making resumes pass through ATS filters and catch recruiter attention. Always return structured JSON only." },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content || '{}');
}
