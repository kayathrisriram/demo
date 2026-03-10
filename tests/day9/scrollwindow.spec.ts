import {test} from '@playwright/test'

test("mouseactions",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    //approach1
    await page.evaluate(()=>{
      window.scrollBy(0,80)//vertically(x,y)=(0,100)
      window.scrollBy(2,0)//(x,y)=>(500,0)
    })


    //approach 2
     const ele=page.locator('#country')
     ele.scrollIntoViewIfNeeded();
     await page.waitForTimeout(5000)
  
//bounding box - approach 3
    let val=page.locator('#country')
    const box=await val.boundingBox();// position x ,y 
    if(box){
    console.log(box.x);//6 - x coordinates - hori scroll
    console.log(box.y);//600 - y coord ,verti scroll
    await page.mouse.wheel(0,box.y);
    }
    await page.waitForTimeout(10000)

})