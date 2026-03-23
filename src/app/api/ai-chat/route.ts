import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const { messages, context } = await req.json();

    if (!GEMINI_API_KEY) {
      // Fallback mock responses for demo without API key
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      let reply = '';

      if (lastMessage.includes('bfs') || lastMessage.includes('breadth')) {
        reply = "BFS (Breadth-First Search) is your tool in the 'Breadth Finder' world. It explores level-by-level, making it perfect for finding the ABSOLUTE shortest path in unweighted networks. Think of it like a ripple in a pond, reaching every point at distance 1, then distance 2, and so on. Time Complexity: O(V+E).";
      } else if (lastMessage.includes('dfs') || lastMessage.includes('depth')) {
        reply = "DFS (Depth-First Search) is what you use in 'Deep Diver'. It plunges as deep as possible into a branch before backtracking. It's the go-to for maze solving, cycle detection, and topological sorting because it explores full paths effectively. Time Complexity: O(V+E).";
      } else if (lastMessage.includes('a*') || lastMessage.includes('astar') || lastMessage.includes('navigator')) {
        reply = "A* (A-Star), the tech behind 'Smart Navigator', is an 'informed' search algorithm. It uses a heuristic (an educated guess) to prioritize paths that seem closer to the goal. It combines actual cost (g) and estimated cost (h) to find the optimal path faster than Dijkstra. f(n) = g(n) + h(n).";
      } else if (lastMessage.includes('queen') || lastMessage.includes('backtrack')) {
        reply = "In 'Queen Master', you use Backtracking to solve the N-Queens puzzle. It's a refinement of brute force where you build a solution incrementally, abandoned a path ('pruning') as soon as it violates a rule. This makes it massive more efficient than checking every combination!";
      } else if (lastMessage.includes('knapsack') || lastMessage.includes('optimization')) {
        reply = "The 'Optimization Expert' world covers the Knapsack problem—a classic of combinatorial optimization. You must decide which items to'0/1' (take or leave) to maximize value within a weight limit. It's often solved with Dynamic Programming to avoid re-calculating subproblems.";
      } else if (lastMessage.includes('sorting') || lastMessage.includes('bubble') || lastMessage.includes('selection')) {
        reply = "In 'The Organizer', you see sorting algorithms like Bubble Sort (elements 'bubble up' through swaps) and Selection Sort (finding the minimum and swapping it into place). These are foundational for data organization! Selection Sort is O(n²) because it scans the unsorted part repeatedly.";
      } else if (lastMessage.includes('hello') || lastMessage.includes('hi')) {
        reply = "Welcome to AI Algo Quest! 🤖 I'm your high-level algorithm strategist. I can explain the mechanics behind Breadth Finder (BFS), Deep Diver (DFS), Smart Navigator (A*), and more. What breakthrough are we working on today?";
      } else {
        reply = "I'm here to illuminate the algorithms of AI Algo Quest! Whether it's the ripple effect of BFS, the deep exploration of DFS, or the strategic pruning of Backtracking, I can help you master the logic. Which world are you currently traversing?";
      }

      return NextResponse.json({ reply });
    }

    const systemPrompt = `You are the lead AI Guide for "AI Algo Quest" - a premium gamified algorithm learning platform. 
Your goal is to explain complex computer science concepts with absolute clarity, using 3-5 sentences of high-quality, engaging content.
You know everything about:
- Breadth Finder (BFS): Level-by-level exploration, shortest paths, queue mechanisms.
- Deep Diver (DFS): Path exploration, backtracking, stack/recursion, cycle detection.
- Smart Navigator (A*): Heuristics, f = g + h, efficient pathfinding.
- Queen Master (Backtracking): Constraint satisfaction, pruning search spaces.
- Optimization Expert (Knapsack/Coloring): Value density, greedy vs optimal, adjacency constraints.
- The Organizer (Sorting): Bubble Sort, Selection Sort, Insertion Sort mechanics.

Tone: Professional, expert, encouraging, and slightly futuristic/game-like.
Emojis: Use 1-2 relevant emojis to keep it visual.
Feedback: If a user asks for a hint, don't just give the answer; explain the *logic* they should look for (e.g., "Look at the neighbors of Node B first...").`;

    const contents = [
      {
        role: 'user',
        parts: [{ text: systemPrompt }]
      },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }))
    ];

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 512,
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error:', err);
      return NextResponse.json({ reply: "I'm having trouble connecting right now. Try asking me about BFS, DFS, or any algorithm you're working on!" });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I could not generate a response. Please try again.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('AI Chat error:', error);
    return NextResponse.json({ reply: "Oops! Something went wrong. Ask me about any algorithm and I'll help!" });
  }
}
