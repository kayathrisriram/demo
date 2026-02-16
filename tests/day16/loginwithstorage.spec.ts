import {test} from  '@playwright/test'

test.use({storageState:'./login.json'})//link 

test('storage state',async({page})=>{
    
    await page.locator('//*[@class="inventory_item"]')
    .filter({hasText:'Sauce Labs Backpack'})
    .getByRole("button")
    .click();


})