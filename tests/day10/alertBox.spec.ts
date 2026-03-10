import {expect, test} from '@playwright/test'



test.only("Simple Alert",async({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/')
 //handling the event - page.on()

page.on('dialog',async(dia)=>
   {
 console.log(dia.type())//simple alert
 console.log(dia.message())//I am an alert box!
 await dia.accept();//clicking on "ok" button
 })

 await page.click("button:has-text('Simple Alert')")// trigger the event 
})

test("confirmation Alert",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')


    page.on('dialog',async (dialog)=>{
    console.log(dialog.type())//confirmation alert
    console.log(dialog.message())// information inside the alert
    expect(dialog.message()).toContain('Press a button!')//assertion
    await dialog.dismiss();//cancell
    //await dialog.accept();//ok
    })

    await page.click("button:has-text('Confirmation Alert')")//trigerring the event
    await page.waitForTimeout(5000)
   })



   test("prompt Alert",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    page.on('dialog',async (dialog)=>{
    console.log(dialog.type())//
    console.log(dialog.message())//info
    console.log(dialog.defaultValue())//harry potter
    await dialog.accept("test");//textbox
    //await dialog.dismiss("test");
    })
    await page.click("button:has-text('Prompt Alert')")
    
await page.waitForTimeout(10000)
   })
