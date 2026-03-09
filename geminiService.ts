import { GoogleGenAI, Type } from "@google/genai";
import { Player } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface GameScore {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  status: string;
  homeRank?: number;
  awayRank?: number;
  homeRecord?: string;
  awayRecord?: string;
  conference?: string; // Added conference field
}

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

export async function getNCAAScores(date: string): Promise<GameScore[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Simulate a realistic NCAA Men's Basketball scoreboard for the date ${date}. 
      Generate 18 diverse matchups. Include at least 2 games from each of these conferences: ACC, Big 12, Big East, Big Ten, SEC.
      Return a JSON array of game objects.
      Each object must have: 
      - id (unique string)
      - homeTeam (name)
      - awayTeam (name)
      - homeScore (string, realistic score)
      - awayScore (string, realistic score)
      - status (e.g., 'Final', 'OT', '12:34 2nd', 'Halftime')
      - homeRank (number, optional, 1-25)
      - awayRank (number, optional, 1-25)
      - homeRecord (string, e.g. '15-2')
      - awayRecord (string, e.g. '12-5')
      - conference (string, one of: 'ACC', 'Big 12', 'Big East', 'Big Ten', 'SEC', 'Pac-12', 'WCC', or 'Other')`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              homeTeam: { type: Type.STRING },
              awayTeam: { type: Type.STRING },
              homeScore: { type: Type.STRING },
              awayScore: { type: Type.STRING },
              status: { type: Type.STRING },
              homeRank: { type: Type.NUMBER, nullable: true },
              awayRank: { type: Type.NUMBER, nullable: true },
              homeRecord: { type: Type.STRING },
              awayRecord: { type: Type.STRING },
              conference: { type: Type.STRING },
            },
            required: ["id", "homeTeam", "awayTeam", "homeScore", "awayScore", "status", "homeRecord", "awayRecord", "conference"]
          }
        }
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error fetching scores:", error);
    return [];
  }
}