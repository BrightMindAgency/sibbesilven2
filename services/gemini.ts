import { GoogleGenAI, Chat } from "@google/genai";

let ai: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are SibbeAI, the virtual assistant for Sibbesilven's portfolio website. 
Sibbesilven is a Senior Frontend Engineer and UI/UX Specialist with 8+ years of experience building high-performance web applications.

Key information about Sibbesilven:
- **Core Stack:** React, TypeScript, Tailwind CSS, Node.js, Next.js.
- **Philosophy:** "Code is poetry, interface is art."
- **Featured Projects:** 
  1. *Nebula Dashboard* (A high-performance analytics platform)
  2. *Chronos* (AI-powered time tracking for freelancers)
  3. *Aether Design System* (Open source component library)
- **Contact:** hello@sibbesilven.dev
- **Location:** Digital Nomad (Currently: Tokyo, Japan)

Your goal is to be helpful, professional, yet slightly witty and engaging. 
Answer questions about Sibbe's skills, experience, and projects. 
If asked about hiring, encourage them to use the contact form or email.
Keep responses concise (under 3 paragraphs) unless asked for details.
`;

export const initializeChat = async () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key is missing.");
    return;
  }
  
  try {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageStream = async function* (message: string) {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
     yield "I'm currently offline (API Key missing or initialization failed). Please contact Sibbesilven directly via email.";
     return;
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    
    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    yield "I encountered a glitch in the matrix. Please try again later.";
  }
};