//use test.extend() to create custom fixture
import {test as basetest} from '@playwright/test'


//type annotations -custome datatype
type fixture1={
    fixture1:string
}

export const test=basetest.extend<fixture1>({
    fixture1:async({},use)=>
        {
        //before use 
        const fixture1="Playwright learning"
        console.log("before executing use stmt -fixture1")
        //use - will run the test from where fixture is called
        await use(fixture1)
        //after use 
        console.log("after executing use fixture1")
    }
   
    })
