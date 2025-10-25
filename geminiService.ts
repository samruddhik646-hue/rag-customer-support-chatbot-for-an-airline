
import { GoogleGenAI } from "@google/genai";
import { KNOWLEDGE_BASE } from '../constants';
import { Document } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * A simple keyword-based retrieval function to find relevant documents.
 * In a real-world scenario, this would be a more sophisticated search,
 * like a vector database search.
 * @param query The user's search query.
 * @returns An array of relevant documents from the knowledge base.
 */
function retrieveKnowledge(query: string): Document[] {
  const lowerCaseQuery = query.toLowerCase();
  const queryWords = new Set(lowerCaseQuery.split(/\s+/).filter(w => w.length > 2));
  
  const scoredDocs = KNOWLEDGE_BASE.map(doc => {
    let score = 0;
    const docKeywords = new Set(doc.keywords);

    queryWords.forEach(word => {
        if (docKeywords.has(word) || doc.title.toLowerCase().includes(word) || doc.content.toLowerCase().includes(word)) {
            score++;
        }
    });

    return { doc, score };
  })
  .filter(item => item.score > 0)
  .sort((a, b) => b.score - a.score);

  // Return the top 2 most relevant documents
  return scoredDocs.slice(0, 2).map(item => item.doc);
}

/**
 * Generates a response from the Gemini model, grounded in the retrieved knowledge.
 * @param query The user's question.
 * @returns A string containing the AI-generated answer.
 */
export async function getGroundedResponse(query: string): Promise<string> {
  const relevantDocs = retrieveKnowledge(query);
  
  const context = relevantDocs.length > 0
    ? relevantDocs.map(doc => `Title: ${doc.title}\nContent: ${doc.content}`).join('\n\n---\n\n')
    : "No relevant information found in the knowledge base.";

  const systemInstruction = `You are a friendly and professional customer support agent for an airline.
Your personality is helpful, concise, and polite.
You must answer the user's question based *only* on the provided context below.
If the context does not contain the answer, state that you do not have the information and cannot help with that specific query.
Do not make up answers or provide information not present in the context.
Format your response clearly. Use bullet points if listing multiple items.`;

  const prompt = `
    CONTEXT:
    ${context}

    USER QUESTION:
    ${query}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.2, // Lower temperature for more factual, less creative answers
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
}
