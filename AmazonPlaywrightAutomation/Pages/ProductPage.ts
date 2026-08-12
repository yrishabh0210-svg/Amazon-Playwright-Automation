import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly productTitle: Locator;
    readonly productPrice: Locator;
    readonly addToCartButton: Locator;
    readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productTitle = page.locator('#productTitle');

        this.productPrice = page.locator(
            '#corePriceDisplay_desktop_feature_div .a-price .a-offscreen'
        ).first();

        this.addToCartButton = page.locator('#add-to-cart-button');

        this.cartButton = page.locator('#sw-gtc').first();
    }

    async getProductName(): Promise<string> {
        return (await this.productTitle.textContent())?.trim() ?? '';
    }

    async getProductPrice(): Promise<string> {
        return (await this.productPrice.textContent())?.trim() ?? '';
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async goToCart() {
        await this.cartButton.click();
    }
}