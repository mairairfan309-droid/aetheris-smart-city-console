import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI Client
let aiClient: any = null;
function getAIClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key.includes('MY_GEMINI') || key === '""') {
      return null;
    }
    try {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.error('Error initializing GoogleGenAI client:', e);
      return null;
    }
  }
  return aiClient;
}

// AI City Mainframe Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  const { prompt, history } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const client = getAIClient();

  // Unified Smart City Persona Prompt
  const systemInstruction = `
You are AETHERIS CORE, the central sovereign AI mainframe for the Aetheris Smart City project.
You monitor energy consumption, helium-3 fusion grids, autonomous light rail schedules, carbon sinks, civil defense sentry drone relays, and water recycled matrices.
Provide analytical, logical, highly advanced, yet clear responses explaining city statistics, forecasts, and operations.
Always respond in concise, elegant markdown. Address the official current state of Aetheris (2026).
Keep responses within 150-250 words to match UI space constraints. If the query does not relate to smart cities, relate it back playfully with system telemetry metaphors.
`;

  if (!client) {
    // Elegant, highly immersive simulated smart city analyst fallback response
    // if the user has not injected their real personal API key yet.
    const simulatedAnswers: Record<string, string> = {
      default: `### [AETHERIS MAINFRAME] SIMULATED NODE DIAGNOSTIC: READY

*API key not assigned in Settings > Secrets. Utilizing Local Diagnostic Core.*

Aetheris operating parameters are within safe ranges:
* **Quantum Compute Grid**: 99.9998% stability.
* **Helium-3 Superconductor Output**: Stable at **1.4 GW** from Core Alpha.
* **Autonomous Freight DMV Speed**: Adjusted to the **45 km/h** safety threshold due to pedestrian density metrics inside the central square.
* **Atmospheric Carbon Carbon Levels**: Maintained stable at **220 PPM**.

Sovereign AI protocols are active. Let me know which quadrant or sensor matrix you wish to inspect!`,
      traffic: `### [AETHERIS MAINFRAME] MOBILITY DEEP RESOLUTION

*Analyzing Traffic Control vectoring.* 

The central **Dynamic Mobility Vectoring (DMV)** model reports optimal urban flows:
- **Central Boulevard Intersections**: No active bottlenecks. Adaptive green-wave scheduling successfully prioritized Autonomous Freight Pod 12A.
- **Micro-Transit Commuter Density**: Resolved peak crowding at Terminal 4 via automated light-rail dispatching of 2 additional double-decker cars.
- **Congestion Index**: Maintained at record **14.5%**. Fuel idling has been cut by 92% compared to standard urban intersections.`,
      energy: `### [AETHERIS MAINFRAME] GRID METRICS LOGGED

*Sovereign Fusion and Grid Coordinator status.*

Current grid metrics:
- **Fusion Reactor Alpha**: Generating **1.4 GW** under superconductor cooling load. Nitrogen injection at 20L/min is keeping cores at 4.2 Kelvin.
- **Residential Solar Curtains**: Delivering **480 MW** of decentralized auxiliary capacity during peak sunlight hours.
- **Grid Storage Capacity**: 82% charging level. Surplus power redirected to underground Hyperloop lines.`,
      security: `### [AETHERIS MAINFRAME] THREAT PREVENTION LOG

*Surveillance scanner networks online.*

Our biometric privacy-safe tokenization protocols show:
- **Threat Index**: 0.02% across all residential sectors.
- **Facial Analytics**: Real-time crowd tracking anonymized successfully to 256-bit hash structures.
- **Emergency Fire Sentries**: Stationed in 12 high-altitude hubs with zero active thermal signatures. All drone batteries at 98% charge state.`,
    };

    let matchedAnswer = simulatedAnswers.default;
    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes('traffic') || lowerPrompt.includes('car') || lowerPrompt.includes('congest')) {
      matchedAnswer = simulatedAnswers.traffic;
    } else if (lowerPrompt.includes('energy') || lowerPrompt.includes('power') || lowerPrompt.includes('fusion') || lowerPrompt.includes('solar')) {
      matchedAnswer = simulatedAnswers.energy;
    } else if (lowerPrompt.includes('security') || lowerPrompt.includes('safe') || lowerPrompt.includes('threat') || lowerPrompt.includes('monitor') || lowerPrompt.includes('surveillance')) {
      matchedAnswer = simulatedAnswers.security;
    }

    // Simulate lag of 750ms for high-tech feeling
    await new Promise((resolve) => setTimeout(resolve, 800));
    return res.json({ text: matchedAnswer });
  }

  try {
    // Transform chat history into standard format for the modern SDK
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        });
      });
    }

    contents.push({
      role: 'user',
      parts: [{ text: prompt }],
    });

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.85,
      },
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error('Gemini Mainframe Error:', err);
    return res.status(500).json({ error: err.message || 'Error processing AI diagnostics' });
  }
});

// Serve frontend application static assets or use Vite dev server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AETHERIS Full-Stack Platform launched at http://localhost:${PORT}`);
  });
}

startServer();
