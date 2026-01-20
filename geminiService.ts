
import { GoogleGenAI, Type } from "@google/genai";
import { Player } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDraftAdvice(currentRoster: Player[], availablePlayers: Player[]): Promise<string> {
  const rosterStr = currentRoster.map(p => `${p.name} (${p.team})`).join(", ");
  const availableStr = availablePlayers.slice(0, 10).map(p => `${p.name} (${p.team}, PPG: ${p.pointsPerGame})`).join(", ");

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `As a March Madness expert, give me quick draft advice. 
    My current team: ${rosterStr || "None yet"}. 
    Top available players: ${availableStr}.
    Keep it under 60 words and pick one specific name to target.`,
  });

  return response.text || "No advice available at this moment.";
}

export async function simulateTournamentProgress(players: Player[]): Promise<{ playerId: string, pointsScored: number }[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Simulate one round of NCAA tournament scoring for these players: ${players.map(p => p.name).join(", ")}. 
    Return a JSON array of objects with 'playerId' (matching input) and 'pointsScored' (a realistic single game score between 5 and 35).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            playerId: { type: Type.STRING },
            pointsScored: { type: Type.NUMBER }
          },
          required: ["playerId", "pointsScored"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse simulation results", e);
    return [];
  }
}
