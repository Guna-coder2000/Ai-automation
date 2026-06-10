import {
    AIResponse,
    ValidationResult
} from './types';

export class AIValidator {

    validateResponse(
        response: AIResponse
    ): ValidationResult {

        if (
            !response.content ||
            response.content.trim() === ''
        ) {

            return {
                valid: false,
                message: 'Empty Response'
            };

        }

        return {
            valid: true,
            message: 'Response Valid'
        };

    }

    validateTokens(
        response: AIResponse
    ): ValidationResult {

        if (
            response.tokensUsed <= 0
        ) {

            return {
                valid: false,
                message: 'Invalid Token Usage'
            };

        }

        return {
            valid: true,
            message: 'Token Usage Valid'
        };

    }

    validateSuccess(
        response: AIResponse
    ): ValidationResult {

        return {
            valid: response.success,
            message:
                response.success
                    ? 'Success'
                    : 'Failed'
        };

    }

}