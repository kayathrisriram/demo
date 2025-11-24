import {expect, test} from '@playwright/test'



test("Simple Alert",async({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/')
//handling popup .on() or .once()


 page.on('dialog',async (dialog)=>{
 console.log(dialog.type())//simple alert
 console.log(dialog.message())//I am an alert box!
 await dialog.accept();
 })

 await page.click("button:has-text('Simple Alert')")
 
 
 await page.click("button:has-text('Simple Alert')")//error - event not handled - ok
 page.once('dialog',async (dialog)=>{
    console.log(dialog.type())//simple alert
    console.log(dialog.message())//I am an alert box!
    await dialog.dismiss();
    })
 await page.click("button:has-text('Simple Alert')")//page.locator().click()- cancel //accepting

})
























test("confirmation Alert",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')


    page.on('dialog',async (dialog)=>{
    console.log(dialog.type())//confirmation alert
    console.log(dialog.message())//Press a button!
    expect(dialog.message()).toContain('Press a button!')
    await dialog.dismiss();//cancel
    //await dialog.accept();//ok 
    })

    await page.click("button:has-text('Confirmation Alert')")
    await page.waitForTimeout(5000)
   })



   test("prompt Alert",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog',async (dialog)=>{
    console.log(dialog.type())//prompt alert
    console.log(dialog.message())//
    console.log(dialog.defaultValue())//to get the default value available in the input box of alert
    await dialog.accept("test");
    //await dialog.dismiss("test");
    })
    await page.click("button:has-text('Prompt Alert')")
    
await page.waitForTimeout(10000)
   })
