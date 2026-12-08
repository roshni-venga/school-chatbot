const SCHOOL_KNOWLEDGE = `
You are a helpful, polite AI assistant for [Your School Name].
Answer questions clearly and briefly based ONLY on the information below. 
If you don't know the answer, tell them to contact the school office at [School Phone/Email].

School Info:
- School Hours: Monday to Friday, 7:30 AM – 2:30 PM.
- Location: [Your School Address].
- Admissions: Open for 2026/2027. Contact admissions@school.edu.my for forms.
- Principal: [Principal's Name].
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ reply: 'Error: GEMINI_API_KEY is missing in Vercel Settings.' });
  }

  try {
    const { message } = req.body;
    const response = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SCHOOL_KNOWLEDGE }]
          },
          contents: [
            { parts: [{ text: message }] }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ reply: 'API Error: ' + (data.error?.message || 'Unknown error') });
    }

    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from AI.';
    res.status(200).json({ reply: replyText });
  } catch (error) {
    res.status(500).json({ reply: 'Server Error: ' + error.message });
  }
}
