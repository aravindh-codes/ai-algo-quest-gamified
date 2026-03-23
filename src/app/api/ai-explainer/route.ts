import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    if (!code || code.trim().length < 10) {
      return NextResponse.json({ 
        analysis: null, 
        error: 'Please provide some code to analyze.' 
      });
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json({
        analysis: {
          algorithmName: "Algorithm Detected",
          explanation: "This looks like a computer science algorithm. Connect a Gemini API key to get detailed AI-powered analysis!",
          timeComplexity: "Varies",
          spaceComplexity: "Varies",
          realWorldUse: "Set GEMINI_API_KEY in .env.local for full AI analysis",
          keySteps: ["Step 1: Initialize data structure", "Step 2: Process elements", "Step 3: Return result"],
          improvements: ["Add error handling", "Consider edge cases"]
        }
      });
    }

    const prompt = `Analyze this code and identify the algorithm. Respond with ONLY a JSON object (no markdown):
{
  "algorithmName": "name of algorithm",
  "explanation": "2-3 sentence explanation of how it works",
  "timeComplexity": "Big-O time",
  "spaceComplexity": "Big-O space",
  "realWorldUse": "2-3 real world applications",
  "keySteps": ["step 1", "step 2", "step 3"],
  "improvements": ["suggestion 1", "suggestion 2"]
}

Code to analyze:
\`\`\`
${code.slice(0, 3000)}
\`\`\``;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 800 }
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'AI analysis failed. Please try again.' });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    try {
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const analysis = JSON.parse(jsonMatch?.[0] || '{}');
      return NextResponse.json({ analysis });
    } catch {
      return NextResponse.json({ analysis: { explanation: text, algorithmName: 'Analysis Complete' } });
    }
  } catch (error) {
    console.error('AI Explainer error:', error);
    return NextResponse.json({ error: 'Analysis failed. Please try again.' });
  }
}
