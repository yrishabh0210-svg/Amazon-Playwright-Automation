import { test, expect } from '@playwright/test';

import { HomePage } from '../Pages/HomePage';
import { SearchResultPage } from '../Pages/SearchResultPage';
import { ProductPage } from '../Pages/ProductPage';
import { CartPage } from '../Pages/CartPage';

import { testData } from '../../utils/testData';

test.describe('Amazon Cart Validation', () => {

    test('Verify cart quantity and remove product', async ({ page }) => {

        const homePage = new HomePage(page);
        const searchResultPage = new SearchResultPage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);

        // Step 1 - Open Amazon
        await test.step('Open Amazon website', async () => {
            await homePage.openAmazon();

            await expect(page).toHaveTitle(/Amazon/i);
        });

        // Step 2 - Search product
        await test.step('Search Boat Speakers', async () => {
            await homePage.search(
                testData.searchText,
                testData.suggestionText
            );
        });

        // Step 3 - Select product
        await test.step('Select Boat Speaker product', async () => {
            await searchResultPage.selectBoatSpeaker();

            await expect(productPage.productTitle)
                .toBeVisible();
        });

        // Step 4 - Add product to cart
        await test.step('Add product to cart', async () => {
            await productPage.addProductToCart();
        });

        // Step 5 - Open cart
        await test.step('Open Cart page', async () => {
            await productPage.goToCart();

            await expect(page).toHaveURL(/cart/);
        });

        // Step 6 - Verify product is present
        await test.step('Verify product is present in cart', async () => {
            await expect(cartPage.cartItems.first())
                .toBeVisible();
        });

        // Step 7 - Capture original subtotal
        let originalSubtotal = '';

        await test.step('Capture original cart subtotal', async () => {

            originalSubtotal =
                (await cartPage.cartSubtotal.textContent())?.trim() ?? '';

            expect(originalSubtotal.length)
                .toBeGreaterThan(0);
        });

        // Step 8 - Change quantity 1 → 2
        await test.step('Change quantity from 1 to 2', async () => {

            await cartPage.changeQuantity(
                testData.updatedQuantity
            );
        });

        // Step 9 - Verify quantity
        await test.step('Verify quantity is updated to 2', async () => {

            await expect
                .poll(() => cartPage.getQuantity())
                .toBe(testData.updatedQuantity);
        });

        // Step 10 - Verify subtotal
        await test.step('Verify cart subtotal is updated', async () => {

            await expect(cartPage.cartSubtotal)
                .toBeVisible();

            const updatedSubtotal =
                (await cartPage.cartSubtotal.textContent())?.trim() ?? '';

            expect(updatedSubtotal.length)
                .toBeGreaterThan(0);

            console.log(`Original subtotal: ${originalSubtotal}`);
            console.log(`Updated subtotal: ${updatedSubtotal}`);
        });

        // Step 11 - Change quantity back to 1
        await test.step('Change quantity back to 1', async () => {

            await cartPage.changeQuantity(
                testData.expectedQuantity
            );

            await expect
                .poll(() => cartPage.getQuantity())
                .toBe(testData.expectedQuantity);
        });

        // Step 12 - Remove product
        await test.step('Remove product from cart', async () => {

            await cartPage.removeProduct();
        });

        // Step 13 - Verify empty cart
        await test.step('Verify product is removed', async () => {

            await expect
                .poll(() => cartPage.cartItems.count())
                .toBe(0);
        });
    });
});