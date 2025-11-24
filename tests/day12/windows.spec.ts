import {chromium, test,expect} from '@playwright/test'


test("multitab -context",async()=>{
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page=await context.newPage()

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const pagepromise=context.waitForEvent('page')//name of the event

    await page.getByText('OrangeHRM, Inc').click()

    const newpage=await pagepromise//promise -success or failure

    expect(newpage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM')
    await newpage.getByPlaceholder('Enter your email address here').fill("HI")
    await newpage.waitForTimeout(3000)
 
    
})

//approach-2 //promise
test.skip("multitab-promise",async()=>{
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page=await context.newPage()
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");


    const [multipage]=await Promise.all(//promise -class ,all([]) in the promise class
        [
        context.waitForEvent('page'),
        await page.getByText('OrangeHRM, Inc').click()
        ])
       
       await multipage.getByRole('button',{name:'Book a Free Demo'}).click()
       
       
     })

