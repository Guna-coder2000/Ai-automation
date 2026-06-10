import { PlaywrightCodeGenerator } from './playwright-code-generator';
import { PlaywrightTestTemplate } from './templates/playwright-test-template';
import { ScriptSaver } from './script-saver';

export class GenerateAgent {

    private codeGenerator = new PlaywrightCodeGenerator();

    private template = new PlaywrightTestTemplate();

    private scriptSaver = new ScriptSaver();

    generate(plan: any): string {

        const templateCode =
            this.template.generateTemplate(plan.testName);

        const generatedSteps =
            this.codeGenerator.generateSteps(plan.steps);


        const finalScript =
        templateCode.replace(
            '});',
        `
    ${generatedSteps}

    });
    `
                     );

        return this.scriptSaver.saveScript(
            plan.testName,
            finalScript
        );

    }

}