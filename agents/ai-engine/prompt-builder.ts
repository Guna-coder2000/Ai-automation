import dotenv from 'dotenv';
dotenv.config();

import { AIRequest } from './types';

export class PromptBuilder {

    buildPrompt(
        requirement: string
    ): AIRequest {

        return {

            prompt: `
Generate Playwright test steps
for the following requirement:

${requirement}
`,

            model:
                process.env.DEFAULT_MODEL!,

            temperature: 0.7

        };

    }

    buildPlanningPrompt(
        requirement: string
    ): AIRequest {

        return {

            prompt: `
Create a detailed test plan
for:

${requirement}
`,

            model:
                process.env.DEFAULT_MODEL!,

            temperature: 0.5

        };

    }

}