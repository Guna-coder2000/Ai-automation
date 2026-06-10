import { PromptBuilder } from './prompt-builder';
import { LLMClient } from './llm-client';
import { ResponseParser } from './response-parser';
import { AIValidator } from './ai-validator';

export class AIRunner {

    private promptBuilder =
        new PromptBuilder();

    private llmClient =
        new LLMClient();

    private responseParser =
        new ResponseParser();

    private validator =
        new AIValidator();

    async generateTestSteps(
        requirement: string
    ): Promise<string[]> {

        const request =
            this.promptBuilder
                .buildPrompt(
                    requirement
                );

        const response =
            await this.llmClient
                .sendRequest(
                    request
                );

        const validation =
            this.validator
                .validateResponse(
                    response
                );

        if (!validation.valid) {

            return [];

        }

        return this.responseParser
            .extractSteps(
                response
            );

    }

    async generatePlan(
        requirement: string
    ): Promise<string[]> {

        const request =
            this.promptBuilder
                .buildPlanningPrompt(
                    requirement
                );

        const response =
            await this.llmClient
                .sendRequest(
                    request
                );

        const validation =
            this.validator
                .validateResponse(
                    response
                );

        if (!validation.valid) {

            return [];

        }

        return this.responseParser
            .extractSteps(
                response
            );

    }

}