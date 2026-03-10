import {test} from '@playwright/test'

test('keyboardactions',async({page})=>{

    await page.goto("https://gotranscript.com/text-compare")
    await page.fill("[name='text1']",'welcome to automation')//page.fill("locator","text")//css or xpath page.locator(css/xpath).fill()
    await page.keyboard.press('Control+A')//windows,('Meta +A ')-mac 
    await page.keyboard.press('Control+C')//copy
    await page.keyboard.down('Tab')//locking/pressing // single key 
    await page.keyboard.up('Tab')//up()-releassing the key
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(5000)
})