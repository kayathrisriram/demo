import {expect,test} from '@playwright/test'


test('visual testing',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.waitForTimeout(5000)
await page.getByPlaceholder('Username').fill('Admin123')
//await page.screenshot({ path:'screenshot.png', fullPage: true });
//visual testing 
expect(await page.screenshot({fullPage:true})).toMatchSnapshot('orangehrm.png')//actual
//1st run - take screenshot n saved in WS status - failed 
//2nd run - test ur actual ss with EXpected(screenshot from 1st run)
})