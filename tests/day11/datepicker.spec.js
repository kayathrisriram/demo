import {test} from '@playwright/test'

test.only("date picker",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.fill("#datepicker",'04/25/2025')
    await page.waitForTimeout(10000)
   // await page.fill("#txtDate",'04/29/2025')//daypicker2 //readonly 
    //await page.waitForTimeout(5000)
})



test("calender",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.click("#txtDate")
    // const prev=page.locator("//span[text()='Prev']")
    // const next=page.locator("//span[text()='Next']")
    // const currentMonth=page.locator('(//option[@selected="selected"])[1]')
    // const currentYear=page.locator('(//option[@selected="selected"])[2]')
 let selectMonth="Mar"
 let SelectYear="2026"
    await page.selectOption('.ui-datepicker-year',`${SelectYear}`)//2026
    await page.selectOption('.ui-datepicker-month',`${selectMonth}`)//mar -=month
    await page.locator("tr>td>a:text-is('30')").click()//date-30
    await page.waitForTimeout(10000)
})

//template literals -${} , use back ticks - ` a value ${a} `

//a=15
//console.log("a value: " + a) - output -  a value: 15

//template literals : `a value is ${a}`- back ticks
//console.log(` a value : ${a}`)- a value:5

