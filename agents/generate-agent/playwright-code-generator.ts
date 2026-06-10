export class PlaywrightCodeGenerator {

    generateNavigate(url: string): string {

        return `await page.goto('${url}');`;

    }

    generateType(locator: string, value: string): string {

        return `await page.locator('${locator}').fill('${value}');`;

    }

    generateClick(locator: string): string {

        return `await page.locator('${locator}').click();`;

    }

    generateVerify(locator: string): string {

        return `await expect(page.locator('${locator}')).toBeVisible();`;

    }

    generateStep(step: any): string {

        switch (step.action) {

            case 'goto':
                return this.generateNavigate(step.target);

            case 'fill':
                return this.generateType(
                    step.target,
                    step.value || ''
                );

            case 'click':
                return this.generateClick(step.target);

            case 'verify':
                return this.generateVerify(step.target);

            default:
                return `// Unsupported action ${step.action}`;
        }
    }

    generateSteps(steps: any[]): string {

        return steps
            .map(step => this.generateStep(step))
            .join('\n\n');
    }

}