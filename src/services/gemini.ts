import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface ItineraryDay {
  day: number;
  title: string;
  activities: {
    time: string;
    description: string;
    location?: string;
  }[];
}

export interface ItineraryResponse {
  destination: string;
  duration: string;
  budget: string;
  itinerary: ItineraryDay[];
  travelTips: string[];
}

export const generateItinerary = async (prompt: string): Promise<ItineraryResponse> => {
  const model = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: `Generate a detailed travel itinerary based on this request: "${prompt}". 
    Include daily activities, estimated costs where relevant, and travel tips.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          destination: { type: Type.STRING },
          duration: { type: Type.STRING },
          budget: { type: Type.STRING },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                title: { type: Type.STRING },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      description: { type: Type.STRING },
                      location: { type: Type.STRING }
                    },
                    required: ["time", "description"]
                  }
                }
              },
              required: ["day", "title", "activities"]
            }
          },
          travelTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["destination", "duration", "budget", "itinerary", "travelTips"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getTravelAdvice = async (question: string): Promise<string> => {
  const model = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: question,
    config: {
      systemInstruction: "You are a professional travel advisor for Bookthrift. Provide concise, helpful, and accurate travel advice, visa information, and weather updates. Always be polite and encouraging."
    }
  });

  return response.text || "I'm sorry, I couldn't find an answer to that. Please try again.";
};

export const parseSmartSearch = async (query: string) => {
  const model = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: `Extract flight search parameters from this query: "${query}". 
    Return the origin, destination, departure date, and return date (if applicable) in a structured format. 
    If dates are relative (e.g., "next month"), calculate them based on today's date: ${new Date().toISOString()}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          origin: { type: Type.STRING, description: "IATA code or city name" },
          destination: { type: Type.STRING, description: "IATA code or city name" },
          departureDate: { type: Type.STRING, format: "date" },
          returnDate: { type: Type.STRING, format: "date" },
          tripType: { type: Type.STRING, enum: ["one-way", "round-trip"] },
          passengers: {
            type: Type.OBJECT,
            properties: {
              adults: { type: Type.NUMBER },
              children: { type: Type.NUMBER },
              infants: { type: Type.NUMBER }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
