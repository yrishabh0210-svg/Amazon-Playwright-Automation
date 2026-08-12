import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { SearchResultPage } from '../Pages/SearchResultPage';
import { ProductPage } from '../Pages/ProductPage';
import { CartPage } from '../Pages/CartPage';
import { CheckoutPage } from '../Pages/CheckoutPage';
import { testData } from '../../utils/testData';

test.describe('Amazon End-to-End Shopping Flow', () => {

    test('Verify Boat Speaker shopping flow', async ({ page }) => {
     test.setTimeout(60000);

        const homePage = new HomePage(page);
        const searchResultPage = new SearchResultPage(page);
        // const productPage = new ProductPage(page);
        // const cartPage = new CartPage(page);
        // const checkoutPage = new CheckoutPage(page);

        // Step 1 - Open Amazon
        await test.step('Open Amazon website', async () => {
            await homePage.openAmazon();

            await expect(page).toHaveTitle(/Amazon/i);
        });

        // Step 2 & 3 - Search product and select suggestion
        await test.step('Search Boat Speakers', async () => {
            await homePage.search(
                testData.searchText,
                testData.suggestionText
            );
        });

        // Step 4 - Select product
        await test.step('Select Boat speaker product', async () => {
            await searchResultPage.selectBoatSpeaker();
        });

        // //Step 5 - Verify product page
        // let productName = '';
        // let productPrice = '';

        // await test.step('Verify product details page', async () => {

        //     await expect(productPage.productTitle)
        //         .toBeVisible();

        //     productName = await productPage.getProductName();

        //     productPrice = await productPage.getProductPrice();

        //     expect(productName.length).toBeGreaterThan(0);
        //     expect(productPrice.length).toBeGreaterThan(0);
        // });

        // // Step 6 - Add product
        // await test.step('Add product to cart', async () => {
        //     await productPage.addProductToCart();
        // });

        // // Step 7 - Navigate to cart
        // await test.step('Navigate to cart', async () => {
        //     await productPage.goToCart();

        //     await expect(page).toHaveURL(/cart/);
        // });

        // // Step 8 - Verify product
        // await test.step('Verify selected product is in cart', async () => {

        //     const cartProductName =
        //         await cartPage.getCartProductName();

        //     expect(cartProductName)
        //         .toContain(productName);
        // });

        // // Step 9 - Verify quantity and price
        // await test.step('Verify product quantity and price', async () => {

        //     const quantity =
        //         await cartPage.getQuantity();

        //     expect(quantity)
        //         .toBe(testData.expectedQuantity);

        //     const cartPrice =
        //         await cartPage.getPrice();

        //     expect(cartPrice.length)
        //         .toBeGreaterThan(0);
        // });

        // // Step 10 - Proceed to checkout
        // await test.step('Proceed to checkout', async () => {
        //     await cartPage.proceedToCheckout();
        // });

        // // Step 11-14
        // await test.step(
        //     'Continue checkout until order review page',
        //     async () => {

        //         /*
        //          * Amazon may require login, CAPTCHA, OTP,
        //          * address verification or other security checks.
        //          *
        //          * These security mechanisms must not be bypassed.
        //          */

        //         await checkoutPage.verifyCheckoutPage();

        //         const reviewDisplayed =
        //             await checkoutPage.isOrderReviewDisplayed();

        //         if (reviewDisplayed) {
        //             expect(reviewDisplayed).toBeTruthy();
        //         } else {
        //             console.log(
        //                 'Checkout requires Amazon authentication/security step.'
        //             );
        //         }
        //     }
        // );

        // // Step 15
        // await test.step('Do not place the order', async () => {
        //     console.log(
        //         'Test completed without placing the order.'
        //     );
        // });
    });
});