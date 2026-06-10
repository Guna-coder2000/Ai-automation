import {
    AIResponse
} from './types';

export class ResponseParser {

    parseResponse(
        response: AIResponse
    ): string {

        return response.content;

    }

    extractSteps(
        response: AIResponse
    ): string[] {

        return response.content
            .split('\n')
            .filter(
                step => step.trim() !== ''
            );

    }

    extractCode(
        response: AIResponse
    ): string {

        return response.content;

    }

    validateFormat(
        response: AIResponse
    ): boolean {

        return response.success;

    }

}