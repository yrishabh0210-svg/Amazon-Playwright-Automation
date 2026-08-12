import { Page, Locator } from '@playwright/test';

export class SearchResultPage {
    readonly page: Page;
    readonly productResults: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productResults = page.locator(
            '[data-component-type="s-search-result"]'
        );
    }

    async selectBoatSpeaker() {
        const products = this.productResults.filter({
            hasText: /boat/i
        });

        const count = await products.count();

        if (count === 0) {
            throw new Error('No Boat speaker product found');
        }

        await products.first().locator("//div[@id='sac-suggestion-row-2']").click();
    }
}