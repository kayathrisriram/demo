import { expect, test } from '@playwright/test'
//expect - 5000ms 
test("Radio Button", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#male').check() // await page.check('#male') //css or xpath

    await expect(page.locator('#male')).toBeChecked(); //5sec //true or false 

    //await expect(await page.locator('#male').isChecked()).toBeTruthy();//true
    await page.waitForTimeout(5000)
    await expect(page.locator('#female')).not.toBeChecked();

})

//assignment write for female 
test("checkbox", async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    //single checkbox
    await page.check('[value="sunday"]')//css or xpath 

    expect(page.locator('[value="sunday"]')).toBeChecked();

    await page.waitForTimeout(5000)

    await page.uncheck('[value="sunday"]')

    expect(page.locator('[value="monday"]')).not.toBeChecked();

    await page.waitForTimeout(5000)
})

test("multiple checkbox", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const checkbox = [
        '[value="sunday"]',
        "//input[@id='monday' and @type='checkbox']",
    ]

    for (const local of checkbox) 
        {
        await page.locator(local).check();//css or xpath
        //console.log()
    }
    //to uncheck multiple checkbox

    for (const locat of checkbox) {
        if (await page.locator(locat).isChecked())//ischecked - boolean - true or false 
             {
            await page.locator(locat).uncheck();
        }
    }
    await page.waitForTimeout(5000)
})