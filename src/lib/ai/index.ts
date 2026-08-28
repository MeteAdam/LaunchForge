import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { LanguageModel } from "ai";
import { env } from "../../../env.mjs";

export type SupportedAIProvider = "google" | "openai" | "anthropic";

export interface AIProviderConfig {
  provider: SupportedAIProvider;
  defaultModel: string;
  displayName: string;
}

export function getAIProviderConfig(): AIProviderConfig {
  const provider = env.AI_PROVIDER as SupportedAIProvider;

  switch (provider) {
    case "openai":
      return {
        provider: "openai",
        defaultModel: "gpt-4o-mini",
        displayName: "OpenAI GPT-4o Mini",
      };
    case "anthropic":
      return {
        provider: "anthropic",
        defaultModel: "claude-3-5-sonnet-20241022",
        displayName: "Anthropic Claude 3.5 Sonnet",
      };
    case "google":
    default:
      return {
        provider: "google",
        defaultModel: "gemini-1.5-flash",
        displayName: "Google Gemini 1.5 Flash",
      };
  }
}

/**
 * Dynamically resolves and instantiates the active LLM provider model
 * based on the AI_PROVIDER environment variable without changing any application code.
 */
export function getAIModel(customModel?: string): LanguageModel {
  const config = getAIProviderConfig();
  const modelName = customModel || config.defaultModel;

  switch (config.provider) {
    case "openai": {
      if (!env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY environment variable is not configured.");
      }
      const openai = createOpenAI({
        apiKey: env.OPENAI_API_KEY,
        compatibility: "strict",
      });
      return openai(modelName);
    }

    case "anthropic": {
      if (!env.ANTHROPIC_API_KEY) {
        throw new Error("ANTHROPIC_API_KEY environment variable is not configured.");
      }
      const anthropic = createAnthropic({
        apiKey: env.ANTHROPIC_API_KEY,
      });
      return anthropic(modelName);
    }

    case "google":
    default: {
      if (!env.GOOGLE_GENERATIVE_AI_API_KEY) {
        throw new Error("GOOGLE_GENERATIVE_AI_API_KEY environment variable is not configured.");
      }
      const google = createGoogleGenerativeAI({
        apiKey: env.GOOGLE_GENERATIVE_AI_API_KEY,
      });
      return google(modelName);
    }
  }
}
