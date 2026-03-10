import {expect, test} from '@playwright/test'

test("webtable",async({page})=>{

 await page.goto('https://testautomationpractice.blogspot.com/')

 const table =page.locator('#productTable')

 const column=table.locator('thead tr th')//multi locators
 console.log(await column.count())//4

 const rows=table.locator('tbody tr')//multi elemnets
 console.log(await rows.count())//5 

//*****************to select particular product
// const laptop= rows.filter
// ({
//    has:page.locator('td'),
//    hasText:'Laptop'
// })
// laptop.locator('input').check()



 //****************to select multiple product 
//  await selectProduct(rows,page,'Laptop')
//  await selectProduct(rows,page,'Tablet')

//  async function selectProduct(rows,page,product)
//  {
//     const variable=rows.filter({has:page.locator('td'),hasText:product})
//  await variable.locator('input').check()
//  }

//   })

//*************to read date from table 
// for(let i=0;i< await rows.count();i++)
//    {
//      const row=rows.nth(i);//row[0],row[1]
//      const tds=row.locator('td') 
//      for(let j=0;j< await tds.count()-1;j++)
//      {
//       console.log(await tds.nth(j).textContent()) //row[0][0],row[0][1],row[0][2],row[1][0],row[1][1],row[1][2]
//      }
//    }
// })

//**************pagination
const pages=await page.locator('.pagination li a')
console.log(await pages.count())//4

for(let p=0;p<await pages.count();p++)//p=0,p=1,p=2
{
   if(p>0)//false//1>0//2>0
      {
   await pages.nth(p).click()//
      }
   for(let i=0;i< await rows.count();i++)
         {
           const row=rows.nth(i);
           const tds=row.locator('td')
           for(let j=0;j< await tds.count();j++)//cells in the rows
           {
            console.log(await tds.nth(j).textContent())
           }
         }
}

 })

