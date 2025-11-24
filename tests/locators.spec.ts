import { chromium, test } from '@playwright/test'

// Runs this test exclusively
test("Built-in locators", async () => {
    // Launches a new Chromium browser instance
    const browser = await chromium.launch();

    // Creates a new browser context (like a fresh browser profile)
    const context = await browser.newContext();

    // Opens a new page/tab in the browser
    const page = await context.newPage();

    // Navigates to the OrangeHRM demo login page
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    // Fills the username input field using its placeholder text
    await page.getByPlaceholder("Username").fill("Admin");

    // Fills the password input field using its placeholder text
    await page.getByPlaceholder("Password").fill("admin123");

    // Clicks the login button using its ARIA role and accessible name
    await page.getByRole('button', { name: 'Login' }).click();

    // Waits for 5 seconds to allow the next page to load- just for DEMO
    await page.waitForTimeout(5000);
});


test("CSS ", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com/");
    await page.locator('[name="username"]').fill("Admin");
    await page.locator("[type='password']").fill("admin123");
    await page.locator("button").click()//tagname 
    await page.waitForTimeout(5000)
})


test("xpath", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com/");
    await page.locator("//input[@name='username']").fill("Admin");//xpath 
    await page.locator("//input[@type='password']").fill("admin123");
    await page.pause()
    await page.locator("//button").click()
    
})
