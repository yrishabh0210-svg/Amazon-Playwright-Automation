 import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.searchBox = page.locator("//input[@id='twotabsearchtextbox']");
        this.searchButton = page.locator("//input[@id='nav-search-submit-button']");
    }

    async openAmazon() {
        await this.page.goto('https://www.amazon.com/', {
            waitUntil: 'domcontentloaded'
        });

        await this.searchBox.waitFor({
            state: 'visible',
            timeout: 60000
        });
    }

    async searchProduct(productName: string) {
        await this.searchBox.fill(productName);
    }

    async selectSuggestion(suggestion: string) {
        const suggestionLocator = this.page.locator("//div[@id='sac-suggestion-row-2']").filter({ hasText: suggestion }).first();
            await suggestionLocator.click();
    }

    async search(productName: string, suggestion: string) {
        await this.searchProduct(productName);

        try {
            await this.selectSuggestion(suggestion);
        } catch {
            await this.searchButton.click();
        }
    }
}