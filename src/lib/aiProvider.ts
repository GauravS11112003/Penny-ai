/**
 * AI Provider abstraction layer
 * Supports both Gemini and OpenAI with unified interface
 */

import { askGemini, testGeminiConnection } from './gemini';
import { askOpenAI, testOpenAIConnection } from './openai';
import type { GeminiResult, ApiResponse } from './types';

export type AIProvider = 'gemini' | 'openai';

interface AskAIParams {
    provider: AIProvider;
    query: string;
    allowlist: string[];
    apiKey: string;
    model: string;
    currency: string;
}

/**
 * Universal AI query function that routes to the correct provider
 */
export async function askAI(params: AskAIParams): Promise<ApiResponse<GeminiResult>> {
    const { provider, ...restParams } = params;

    switch (provider) {
        case 'gemini':
            return askGemini(restParams);
        case 'openai':
            return askOpenAI(restParams);
        default:
            return {
                ok: false,
                error: `Unknown AI provider: ${provider}`,
            };
    }
}

/**
 * Test AI connection for any provider
 */
export async function testAIConnection(
    provider: AIProvider,
    apiKey: string,
    model: string
): Promise<ApiResponse> {
    switch (provider) {
        case 'gemini':
            return testGeminiConnection(apiKey, model);
        case 'openai':
            return testOpenAIConnection(apiKey, model);
        default:
            return {
                ok: false,
                error: `Unknown AI provider: ${provider}`,
            };
    }
}

/**
 * Get default model for a provider
 */
export function getDefaultModel(provider: AIProvider): string {
    switch (provider) {
        case 'gemini':
            return 'gemini-1.5-pro';
        case 'openai':
            return 'gpt-4o';
        default:
            return 'gpt-4o';
    }
}

/**
 * Get available models for a provider
 */
export function getAvailableModels(provider: AIProvider): string[] {
    switch (provider) {
        case 'gemini':
            return ['gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp'];
        case 'openai':
            return ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'];
        default:
            return [];
    }
}

/**
 * Get provider display name
 */
export function getProviderName(provider: AIProvider): string {
    switch (provider) {
        case 'gemini':
            return 'Google Gemini';
        case 'openai':
            return 'OpenAI';
        default:
            return provider;
    }
}

/**
 * Get API key documentation URL
 */
export function getProviderDocsUrl(provider: AIProvider): string {
    switch (provider) {
        case 'gemini':
            return 'https://makersuite.google.com/app/apikey';
        case 'openai':
            return 'https://platform.openai.com/api-keys';
        default:
            return '';
    }
}

