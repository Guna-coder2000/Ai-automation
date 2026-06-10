import {
    Browser,
    BrowserContext,
    chromium,
    Page
} from '@playwright/test';

export class BrowserManager {

    private browser: Browser | null = null;

    private context: BrowserContext | null = null;

    private page: Page | null = null;

    async launchBrowser(): Promise<Browser> {

        this.browser = await chromium.launch({
            headless: false
        });

        return this.browser;

    }

    async createContext(): Promise<BrowserContext> {

        if (!this.browser) {

            throw new Error(
                'Browser not launched'
            );

        }

        this.context =
            await this.browser.newContext();

        return this.context;

    }

    async createPage(): Promise<Page> {

        if (!this.context) {

            throw new Error(
                'Context not created'
            );

        }

        this.page =
            await this.context.newPage();

        return this.page;

    }

    async closeBrowser(): Promise<void> {

        if (this.browser) {

            await this.browser.close();

        }

    }

}