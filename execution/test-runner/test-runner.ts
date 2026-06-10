import { BrowserManager } from '../browser-manager/browser-manager';
import { ReportGenerator } from '../../reports/report-generator';

export class TestRunner {

    private browserManager = new BrowserManager();

    async execute(): Promise<void> {

        try {

            await this.browserManager.launchBrowser();

            const context =
                await this.browserManager.createContext();

            const page =
                await this.browserManager.createPage();

            await page.goto(
                'https://example.com'
            );

            console.log(
                'Test Execution Completed'
            );

            const reportGenerator =
                new ReportGenerator(
                    {
                        totalTests: 0,
                        passedTests: 0,
                        failedTests: 0,
                        executionTime: '0s',
                        successRate: 0,
                        generatedAt:
                            new Date().toISOString()
                    }
                );

            const htmlReport =
                reportGenerator.saveHtmlReport();

            const jsonReport =
                reportGenerator.saveJsonReport();

            console.log(
                'HTML Report:',
                htmlReport
            );

            console.log(
                'JSON Report:',
                jsonReport
            );

        } catch (error) {

            console.error(
                'Execution Failed:',
                error
            );

        } finally {

            await this.browserManager.closeBrowser();

        }

    }

}

const runner = new TestRunner();

runner.execute()
    .then(() => {

        console.log(
            'Framework Execution Finished'
        );

    })
    .catch((error) => {

        console.error(
            'Framework Execution Failed',
            error
        );

    });