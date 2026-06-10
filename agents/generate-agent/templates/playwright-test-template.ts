export class PlaywrightTestTemplate {

    generateTemplate(testName: string): string {
    return `
import { test, expect } from '@playwright/test';

test('${testName}', async ({ page }) => {

});
`;
}

}