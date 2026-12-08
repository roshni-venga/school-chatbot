import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SCHOOL_KNOWLEDGE = `
You are a helpful, polite AI assistant for [Your School Name].
Answer questions clearly and briefly based ONLY on the information below. 
If you don't know the answer, tell them to contact the school office at [School Phone/Email].

School Info:
- School Hours: Monday to Friday, 7:30 AM – 2:30 PM.
- Location: [Your School Address].
- Admissions: Open for [Year]. Contact admissions@school.edu.my for forms.
- Principal: [Principal's Name].
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SCHOOL_KNOWLEDGE,
      }
    });

    res.status(200).json({ reply: response.text });
  } catch (error) {
    res.status(500).json({ error: 'Failed to connect to AI.' });
  }
}
