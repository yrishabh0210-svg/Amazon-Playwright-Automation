import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartItems: Locator;
    readonly cartSubtotal: Locator;
    readonly checkoutButton: Locator;
    readonly emptyCartMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartItems = page.locator('[data-asin]').filter({
    has: page.locator('input[name^="quantity"]')
});

        this.cartSubtotal = page.locator(
            '#sc-subtotal-amount-activecart'
        );

        this.checkoutButton = page.locator(
            'input[name="proceedToRetailCheckout"]'
        );

        this.emptyCartMessage = page.getByText(
            /Your Amazon Cart is empty/i
        );
    }

    async openCart() {
        await this.page.goto('https://www.amazon.fr/cart');
    }

    async getCartProductName(): Promise<string> {
        const product = this.cartItems.first();

        return (
            await product
                .locator('.sc-product-title')
                .textContent()
        )?.trim() ?? '';
    }

    async getQuantity(): Promise<string> {
    const quantityDropdown = this.cartItems
        .first()
        .locator('select[name^="quantity"]');

    return await quantityDropdown.inputValue();
}

    async getPrice(): Promise<string> {
        return (
            await this.cartItems
                .first()
                .locator('.sc-product-price')
                .textContent()
        )?.trim() ?? '';
    }

    async changeQuantity(quantity: string) {
        const quantityDropdown = this.cartItems
            .first()
            .locator('select[name^="quantity"]');

        await quantityDropdown.selectOption(quantity);
    }

    async removeProduct() {
        await this.cartItems
            .first()
            .getByRole('button', { name: /delete|remove/i })
            .click();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}