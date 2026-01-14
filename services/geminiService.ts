
import { GoogleGenAI, Type } from "@google/genai";
import { Exoplanet } from "../types";

// Always use the direct process.env.API_KEY without fallback as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExoplanet = async (seedName?: string): Promise<Exoplanet> => {
  const prompt = seedName 
    ? `Generate a scientifically plausible but creative exoplanet named "${seedName}". Provide detailed characteristics including mass, radius, temperature, and atmospheric density in a structured format.`
    : "Generate a random, creative, and scientifically plausible exoplanet with unique characteristics and physical properties.";

  // Use gemini-3-pro-preview for complex STEM and reasoning tasks
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          type: { 
            type: Type.STRING, 
            description: "Choose one: Terrestrial, Gas Giant, Ice Giant, Lava World, Ocean World" 
          },
          description: { type: Type.STRING },
          distance: { type: Type.NUMBER },
          mass: { type: Type.NUMBER },
          radius: { type: Type.NUMBER },
          temperature: { type: Type.NUMBER },
          orbitalPeriod: { type: Type.NUMBER },
          discoveryYear: { type: Type.NUMBER },
          colorPrimary: { type: Type.STRING, description: "Hex color code" },
          colorSecondary: { type: Type.STRING, description: "Hex color code" },
          atmosphereDensity: { type: Type.NUMBER, description: "Between 0 and 1" },
          hasRings: { type: Type.BOOLEAN },
        },
        required: ["id", "name", "type", "description", "distance", "mass", "radius", "temperature", "orbitalPeriod", "discoveryYear", "colorPrimary", "colorSecondary", "atmosphereDensity", "hasRings"]
      }
    }
  });

  // response.text is a property, not a method
  const planet = JSON.parse(response.text.trim()) as Exoplanet;
  return planet;
};
