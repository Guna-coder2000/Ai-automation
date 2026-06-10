export interface AIRequest {

    prompt: string;

    model: string;

    temperature: number;

    provider?: string;

    maxTokens?: number;

}

export interface AIResponse {

    content: string;

    success: boolean;

    tokensUsed: number;

    provider?: string;

    model?: string;

    error?: string;

}

export interface ValidationResult {

    valid: boolean;

    message: string;

}

export interface AIProviderConfig {

    provider: string;

    model: string;

    apiKey?: string;

    baseUrl?: string;

}

export interface AIExecutionResult {

    request: AIRequest;

    response: AIResponse;

    executionTime: number;

}