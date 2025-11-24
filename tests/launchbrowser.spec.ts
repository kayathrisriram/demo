import {test,chromium, Browser, Page}  from "@playwright/test"


test("launch chromium browser",async ()=>{
    const browser:Browser= await chromium.launch({channel:'msedge',headless:false})//opening the browser-headed mode 
    
    const context=await browser.newContext()//independant window

    const page:Page= await context.newPage()//opens new tab

    await page.goto("https://www.gmail.com")//launch the chromium browser
    
})
