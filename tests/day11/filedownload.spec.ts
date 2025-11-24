import {test} from '@playwright/test'

test("download file-event handler",async({page})=>{
    await page.goto("https://www.lambdatest.com/selenium-playground/generate-file-to-download-demo")
    await page.type("#textbox","hi")
    await page.waitForTimeout(5000)
    await page.click('button[id="create"]')

 //event 
        const download= page.waitForEvent('download')//name of the event -download

        await page.locator("#link-to-download").click()
        const File=await download //promise -success
        
        await File.saveAs("Download File/"+File.suggestedFilename())//.png/.pdf/.txt download file /lambdainfo.txt
})


