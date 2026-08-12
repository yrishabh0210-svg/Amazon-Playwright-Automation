import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly checkoutPage: Locator;
    readonly orderReviewHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        this.checkoutPage = page.locator('body');

        this.orderReviewHeading = page.getByText(
            /Order Review|Review your order|Place your order/i
        ).first();
    }

    async verifyCheckoutPage() {
        await this.checkoutPage.waitFor();
    }

    async isOrderReviewDisplayed(): Promise<boolean> {
        return await this.orderReviewHeading.isVisible().catch(() => false);
    }
}