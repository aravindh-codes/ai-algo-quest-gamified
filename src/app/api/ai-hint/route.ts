import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const { levelId, algorithmType, currentState, difficulty } = await req.json();

    const hintPrompts: Record<string, string[]> = {
      bfs: [
        "Use a queue (FIFO). BFS explores all nodes at the current depth before going deeper.",
        "Start from the source node. Click it first, then click all reachable neighbors!",
        "BFS guarantees shortest path in unweighted graphs. Think level by level."
      ],
      dfs: [
        "Use a stack (LIFO). DFS explores as deep as possible then backtracks.",
        "Think of it like exploring a maze - go as far as you can, then backtrack.",
        "Unlike BFS, DFS doesn't find the shortest path, but explores all branches."
      ],
      astar: [
        "A* uses f(n) = g(n) + h(n). Actual cost + estimated cost to goal.",
        "Always expand the node with the lowest f-value! Use the edge weights shown.",
        "Your heuristic should never overestimate - be optimistic!"
      ],
      nqueens: [
        "Queens attack in rows, columns, AND diagonals. Check all three!",
        "Try placing queens column by column, left to right.",
        "If you're stuck in a column, backtrack to the previous column."
      ],
      constraint: [
        "Graph coloring: adjacent nodes must have different colors.",
        "Try using the minimum number of colors possible (chromatic number).",
        "For knapsack: think about value-to-weight ratios!"
      ],
      sorting: [
        "Compare adjacent elements and swap if they're in the wrong order.",
        "Bubble sort takes O(n²) comparisons - find the right pair to swap!",
        "Look for elements that are out of order and bring them to the right place."
      ]
    };

    if (!GEMINI_API_KEY) {
      const hints = hintPrompts[algorithmType] || ["Think about the problem step by step!", "Break it down into smaller sub-problems.", "Check the tutorial in the info button!"];
      const randomHint = hints[Math.floor(Math.random() * hints.length)];
      return NextResponse.json({ hint: `💡 ${randomHint}` });
    }

    const prompt = `You are a helpful AI tutor for a gamified algorithm learning app.
Give ONE concise, actionable hint (1-2 sentences) for a student solving a ${algorithmType.toUpperCase()} problem.
Level: ${levelId}, Difficulty: ${difficulty}
${currentState ? `Current state: ${JSON.stringify(currentState)}` : ''}
Make it encouraging and specific. Start with an emoji. Do not give away the complete solution.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.8, maxOutputTokens: 150 }
      })
    });

    if (!response.ok) {
      const hints = hintPrompts[algorithmType] || [];
      const randomHint = hints[Math.floor(Math.random() * hints.length)] || "Think step by step!";
      return NextResponse.json({ hint: `💡 ${randomHint}` });
    }

    const data = await response.json();
    const hint = data.candidates?.[0]?.content?.parts?.[0]?.text || '💡 Think about the algorithm step by step!';

    return NextResponse.json({ hint });
  } catch (error) {
    console.error('AI Hint error:', error);
    return NextResponse.json({ hint: '💡 Break the problem into smaller steps and think about what data structure the algorithm uses!' });
  }
}
