
import { GoogleGenAI, Type, Modality, GenerateContentResponse } from "@google/genai";
import type { VideoConfig, Scene, ScenePrompt, ReferenceImage } from '../types';
import { Language, translations } from "../translations";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let userApiKeys: string[] = [];
let currentKeyIndex = 0;

export const setApiKeys = (keys: string[]) => {
    userApiKeys = keys.filter(k => k.trim());
    currentKeyIndex = 0;
};

const getApiKey = () => {
    if (userApiKeys.length > 0) {
        return userApiKeys[currentKeyIndex % userApiKeys.length];
    }
    return process.env.API_KEY || '';
};

const rotateKey = () => {
    if (userApiKeys.length > 1) {
        currentKeyIndex = (currentKeyIndex + 1) % userApiKeys.length;
        console.log(`Switching to API key index: ${currentKeyIndex}`);
        return true;
    }
    return false;
};

async function withRetry<T>(
  fn: (apiKey: string) => Promise<T>,
  retries = 3,
  initialDelay = 2000,
  context: string
): Promise<T> {
  let lastError: unknown;

  const totalAttempts = Math.max(retries, userApiKeys.length * 2);

  for (let i = 0; i < totalAttempts; i++) {
    const currentApiKey = getApiKey();
    try {
      return await fn(currentApiKey);
    } catch (error) {
      lastError = error;
      const errorMessage = (error instanceof Error ? error.message : String(error)).toLowerCase();
      
      const isQuotaError = errorMessage.includes('429') || 
                           errorMessage.includes('resource_exhausted') ||
                           errorMessage.includes('quota');

      if (isQuotaError && rotateKey()) {
          console.warn(`Quota exceeded for key in ${context}. Rotated to next key. Retrying immediately.`);
          continue; 
      }

      if (
        errorMessage.includes('503') || 
        errorMessage.includes('overloaded') || 
        errorMessage.includes('unavailable') ||
        isQuotaError
      ) {
        const delay = initialDelay * (2 ** (i % 3));
        console.warn(`Attempt ${i + 1} failed in ${context} with error: ${errorMessage}. Retrying in ${delay}ms...`);
        await sleep(delay + Math.random() * 500);
      } else {
        throw error;
      }
    }
  }

  console.error(`All server retries failed in ${context}.`);
  throw lastError;
}

function getErrorMessage(error: unknown, context: string): string {
    console.error(`Error in ${context}:`, error);
    if (error instanceof Error) {
        const message = error.message;
        if (message.toLowerCase().includes('api key not valid')) {
            return `The API key is not valid. Please check the settings. (Context: ${context})`;
        }
        if (message.toLowerCase().includes('quota') || message.includes('429') || message.toLowerCase().includes('resource_exhausted')) {
            return `All API keys have reached their rate limit or quota. Please add more keys or wait a moment. (Context: ${context})`;
        }
        if (message.toLowerCase().includes('overloaded') || message.toLowerCase().includes('503') || message.toLowerCase().includes('unavailable')) {
            return `The model is currently busy or unavailable. The request was retried but failed. Please try again in a few moments. (Context: ${context})`;
        }
        return `Error in ${context}: ${message}`;
    }
    return `An unknown error occurred in ${context}.`;
}

const scenePromptSchema = {
  type: Type.OBJECT,
  properties: {
    description: { type: Type.STRING },
    style: { type: Type.STRING },
    camera: { type: Type.STRING },
    lighting: { type: Type.STRING },
    environment: { type: Type.STRING },
    elements: { type: Type.ARRAY, items: { type: Type.STRING } },
    motion: { type: Type.STRING },
    dialogue: { type: Type.STRING },
    audio: { type: Type.STRING },
    ending: { type: Type.STRING },
    text: { type: Type.STRING },
    keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    aspect_ratio: { type: Type.STRING },
    duration_seconds: { type: Type.INTEGER },
    fps: { type: Type.INTEGER },
    quality: { type: Type.STRING },
    negative_prompts: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: [
    "description", "style", "camera", "lighting", "environment", "elements",
    "motion", "dialogue", "audio", "ending", "text", "keywords", "aspect_ratio",
    "duration_seconds", "fps", "quality", "negative_prompts"
  ],
};

const sceneSchema = {
  type: Type.OBJECT,
  properties: {
    scene_id: { type: Type.INTEGER },
    time: { type: Type.STRING },
    prompt: scenePromptSchema,
  },
  required: ["scene_id", "time", "prompt"],
};

const fullResponseSchema = {
    type: Type.OBJECT,
    properties: {
        scenes: {
            type: Type.ARRAY,
            items: sceneSchema,
        },
    },
    required: ["scenes"],
};

export const generateStoryIdea = async (
  style: string,
  language: Language,
  modelName: string,
  referenceImageBase64?: string
): Promise<string> => {
  const model = modelName;
  const isGemini3 = modelName.includes('gemini-3');
  const isPro = modelName.includes('pro');
  
  const systemInstruction = translations[language].systemInstruction_generateStoryIdea(style);
  
  let contents: any = "Generate a viral UGC hook idea.";

  if (referenceImageBase64) {
      const match = referenceImageBase64.match(/^data:(image\/.+);base64,(.+)$/);
      if (match) {
        const mimeType = match[1];
        const data = match[2];
        contents = {
            parts: [
                {
                    inlineData: {
                        mimeType,
                        data
                    }
                },
                {
                    text: "Analyze this PRODUCT image. Based on its visual features (packaging, colors, vibe), generate a viral UGC hook and concept specifically for this product."
                }
            ]
        };
      }
  }

  const apiCall = async (apiKey: string) => {
    const ai = new GoogleGenAI({ apiKey });
    const config: any = {
      systemInstruction,
      temperature: 0.9,
    };

    if (isGemini3) {
      config.thinkingConfig = { thinkingBudget: isPro ? 32768 : 24576 };
    }

    const response = await ai.models.generateContent({
      model,
      contents: contents,
      config,
    });
    return response.text.trim();
  };

  try {
     return await withRetry(apiCall, 3, 2000, 'generateStoryIdea');
  } catch (error) {
    throw new Error(getErrorMessage(error, 'generateStoryIdea'));
  }
};


export const generateScript = async (
  storyIdea: string,
  config: VideoConfig,
  language: Language
): Promise<string> => {
  const model = config.model;
  const isGemini3 = config.model.includes('gemini-3');
  const isPro = config.model.includes('pro');
  const systemInstruction = translations[language].systemInstruction_generateScript(config);

  const userPrompt = `
    **Product / Topic / Idea:**
    ${storyIdea}

    **Industry / Niche:** ${config.style}
  `;

  const apiCall = async (apiKey: string) => {
    const ai = new GoogleGenAI({ apiKey });
    const genConfig: any = {
      systemInstruction,
      temperature: 0.8,
      topP: 0.95,
    };

    if (isGemini3) {
      genConfig.thinkingConfig = { thinkingBudget: isPro ? 32768 : 24576 };
    }

    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: genConfig,
    });
    
    return response.text.trim();
  };

  try {
    return await withRetry(apiCall, 3, 2000, 'generateScript');
  } catch (error) {
    throw new Error(getErrorMessage(error, 'generateScript'));
  }
};


export const generateScenePrompts = async (
  generatedScript: string,
  config: VideoConfig,
  language: Language,
  referenceImages: ReferenceImage[],
  existingScenes: Scene[] = []
): Promise<Scene[]> => {
  const model = config.model;
  const isGemini3 = config.model.includes('gemini-3');
  const isPro = config.model.includes('pro');
  
  const assetsDescription = referenceImages.length > 0 
      ? referenceImages.map(img => `- ${img.type.toUpperCase()}: "${img.name}"`).join('\n')
      : "No specific product or model assets provided. Use generic descriptions.";

  const isContinuation = existingScenes.length > 0;
  const systemInstruction = translations[language].systemInstruction_generateScenes(config, isContinuation, assetsDescription);

  const lastSceneNumber = isContinuation ? Math.max(...existingScenes.map(s => s.scene_id)) : 0;
  
  const continuationPromptPart = isContinuation
    ? `
    You have already generated ${lastSceneNumber} scenes. Please continue generating the UGC storyboard starting from scene number ${lastSceneNumber + 1}.

    **Previously Generated Scenes (for context consistency):**
    ${JSON.stringify(existingScenes.slice(-3))} 
    `
    : 'Please break down the script into sequential UGC video scenes.';

  const userPrompt = `
    ${continuationPromptPart}

    **Full UGC Script:**
    ${generatedScript}

    **Configuration:**
    - Total Duration: ${config.duration} seconds
    - Platform Format: ${config.format}
    `;

  const apiCall = async (apiKey: string) => {
    const ai = new GoogleGenAI({ apiKey });
    const genConfig: any = {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: fullResponseSchema,
      temperature: 0.7,
      topP: 0.9,
    };

    if (isGemini3) {
      genConfig.thinkingConfig = { thinkingBudget: isPro ? 32768 : 24576 };
    }

    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: genConfig,
    });

    const rawText = response.text.trim();
    
    const jsonRegex = /```json\s*([\s\S]*?)\s*```|({[\s\S]*})/;
    const match = rawText.match(jsonRegex);
    
    if (!match) {
        throw new Error("Could not find a valid JSON object in the API response.");
    }
    
    const extractedJson = match[1] || match[2];
    
    let parsedJson;
    try {
        parsedJson = JSON.parse(extractedJson);
    } catch (e) {
        console.error("Failed to parse extracted JSON:", e, "Extracted:", extractedJson);
        throw new Error("Invalid JSON format received from API after cleanup.");
    }

    if (parsedJson.scenes && Array.isArray(parsedJson.scenes)) {
        return parsedJson.scenes as Scene[];
    } else {
        console.warn("Received unexpected JSON structure. 'scenes' array not found.", parsedJson);
        return [];
    }
  };

  try {
    return await withRetry(apiCall, 3, 2000, 'generateScenePrompts');
  } catch (error) {
    throw new Error(getErrorMessage(error, 'generateScenePrompts'));
  }
};
  
  export const generateSceneImage = async (scenePrompt: ScenePrompt, referenceImageBase64: string): Promise<string> => {
      const model = 'gemini-2.5-flash-image';
      
      const match = referenceImageBase64.match(/^data:(image\/.+);base64,(.+)$/);
      if (!match) {
          throw new Error("Invalid base64 image format provided for reference.");
      }
      const mimeType = match[1];
      const data = match[2];
  
      const imagePart = {
          inlineData: {
              mimeType,
              data,
          },
      };
      
      const textPart = {
          text: `Using the provided reference image to maintain character/product consistency, create a high-quality UGC (User Generated Content) style image. 
          
          Scene Description: ${scenePrompt.description}
          Visual Style: ${scenePrompt.style}
          Camera: ${scenePrompt.camera}
          Lighting: ${scenePrompt.lighting}
          Environment: ${scenePrompt.environment}
          
          Ensure the image looks authentic, like a high-end social media post.`
      };
  
      const apiCall = async (apiKey: string) => {
          const ai = new GoogleGenAI({ apiKey });
          const response: GenerateContentResponse = await ai.models.generateContent({
              model,
              contents: { parts: [imagePart, textPart] },
              config: {
                  responseModalities: [Modality.IMAGE],
              },
          });
  
          for (const part of response.candidates[0].content.parts) {
              if (part.inlineData) {
                  const base64ImageBytes: string = part.inlineData.data;
                  return `data:image/png;base64,${base64ImageBytes}`;
              }
          }
          throw new Error("No image data found in the response from the model.");
      };
      
      try {
        return await withRetry(apiCall, 3, 2000, 'generateSceneImage');
      } catch (error) {
        throw new Error(getErrorMessage(error, 'generateSceneImage'));
      }
  };
