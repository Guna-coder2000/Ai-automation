import dotenv from 'dotenv';
dotenv.config();

import OpenAI from 'openai';

import {
    AIRequest,
    AIResponse
} from './types';

export class LLMClient {

    private client: OpenAI;

    constructor() {

        console.log(
            'AI Provider Initialized'
        );

        this.client =
            new OpenAI({

                apiKey:
                    process.env.GROK_API_KEY,

                baseURL:
                    'https://api.x.ai/v1'

            });

    }

    async sendRequest(
        request: AIRequest
    ): Promise<AIResponse> {

        try {

            const response =
                await this.client.chat.completions.create({

                    model:
                        request.model,

                    messages: [
                        {
                            role: 'user',
                            content:
                                request.prompt
                        }
                    ],

                    temperature:
                        request.temperature

                });

            return {

                content:
                    response.choices[0]
                        ?.message
                        ?.content || '',

                success: true,

                tokensUsed:
                    response.usage
                        ?.total_tokens || 0

            };

        } catch (error) {

            return {

                content:
                    String(error),

                success: false,

                tokensUsed: 0

            };

        }

    }

    async connectOpenAI(): Promise<boolean> {

        return false;

    }

    async connectGrok(): Promise<boolean> {

        try {

            await this.client.models.list();

            return true;

        } catch {

            return false;

        }

    }

    async connectLlama(): Promise<boolean> {

        return false;

    }

    async validateConnection(): Promise<boolean> {

        return this.connectGrok();

    }

}