import { chromium, test } from '@playwright/test'

test("learning Filtering of locators", async () => {// Launch a new browser instance
    const browser = await chromium.launch();

    // Create a new browser context (like a fresh profile)
    const context = await browser.newContext();

    // Open a new page/tab in the browser
    const page = await context.newPage();

    // Navigate to the OrangeHRM demo login page
    await page.goto("https://opensource-demo.orangehrmlive.com/");

    // Fill in the username field using placeholder text
    await page.getByPlaceholder("Username").fill("Admin");

    // Fill in the password field using placeholder text
    await page.getByPlaceholder("Password").fill("admin123");

    // Click the Login button using its role and name
    await page.getByRole('button', { name: 'Login' }).click();

    await page.pause()
    // Click on the 'Leave' menu item by filtering list items with text 'Leave'
    await page.getByRole('listitem').filter({ hasText: 'Leave' }).click();

    // Alternative: Click the third list item (index starts at 0)
    //await page.getByRole('listitem').nth(2).click();

    // Wait for 10 seconds 
    await page.waitForTimeout(10000);//pause the execution - 10 sec 

   // await page.waitForSelector('[id="test"]')//10 sec 

    // Alternative: Click list item that contains a link with name 'Leave'  by filtering with child/descendant
     //await page.getByRole('listitem').filter({has: page.getByRole('link', {name:'Leave'})}).click();

})



//Assignment
test.skip("sauce lab",async({page})=>{
    await page.goto('https://www.saucedemo.com/v1/')
    await page.getByPlaceholder('Username').fill('standard_user');
    
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button').click();
    
    await page.locator('//*[@class="inventory_item"]')
    .filter({hasText:'Sauce Labs Backpack'})
    .getByRole("button")
    .click();

    await page.waitForTimeout(10000);
    
})