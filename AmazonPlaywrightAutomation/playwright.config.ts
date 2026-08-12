import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: false,

    forbidOnly: false,

    retries: 0,

    workers: 1,

    reporter: [
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }],
        ['list']
    ],

    use: {
        baseURL: 'https://www.amazon.com/',

        trace: 'retain-on-failure',

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        headless: false,

        viewport: {
            width: 1280,
            height: 720
        }
    },

    projects: [
        {
            name: 'chromium',

            use: {
                ...devices['Desktop Chrome']
            }
        }
    ]
});