import {test} from '@playwright/test'


test('Mouse hover',async({page})=>{
 
    await page.goto('https://www.snapdeal.com')

    const fashion =await page.locator('//span[text()="Home & Kitchen"]')
  
    fashion.hover()

    await page.waitForTimeout(5000)
   
})


test('right click',async({page})=>{

    await page.goto('https://www.snapdeal.com')
    const fashion =await page.locator('//span[text()="Home & Kitchen"]')
  
    await fashion.click({button:'right'})//{k:v} - >right click 

    await page.waitForTimeout(5000)
   
})

test('double click',async({page})=>{

    await page.goto('https://www.snapdeal.com')
    const fashion =await page.locator('//span[text()="Home & Kitchen"]')
  
    fashion.hover()

    await page.waitForTimeout(5000)
    
     const ele=await page.locator("//span[text()='Electric Cookers']");
     
     ele.dblclick()//doubleclick
     
     await page.waitForTimeout(10000)
   
})

test("drag and drop",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
   
    const ele1=await page.locator("#draggable")//target ele
    const ele2=await page.locator("#droppable")//target location
    
    await ele1.dragTo(ele2)//dragagble ele.dragTo(traget location )
   
    await page.waitForTimeout(5000)
   })
   
//asssignment-https://testautomationpractice.blogspot.com/