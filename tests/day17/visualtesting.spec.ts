import {expect,test} from '@playwright/test'


test('visual testing',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.waitForTimeout(5000)
await page.getByPlaceholder('Username').fill('Admin123')
//await page.screenshot({ path:'screenshot.png', fullPage: true });
//visual testing 
expect(await page.screenshot({fullPage:true})).toMatchSnapshot('orangehrm.png')
//1st run - capture the scrrenshot and save it with orangehrm.png - result- failure status
//2nd run - expected image 
})