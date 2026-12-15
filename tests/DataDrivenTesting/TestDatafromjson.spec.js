import{test,expect} from "@playwright/test"
import data from "../../TestData/data.json"
test("Valid and Invalid credentails",async({page})=>{
    for(let d of data.valid)
    {
        await page.goto(d.url);
         await page.locator("#username").fill(d.Username);
        await page.locator("input#password").fill(d.Password);
        await page.getByRole("button",{name:"Submit"}).click();
        let title = await page.title();
        if(title==="Logged In Successfully | Practice Test Automation")
        {
            console.log("Valid Credentials");
        }
        else
            {
                 console.log("Invalid Credentials");
            }
            }

            for(let d of data.invalid)
            {
        await page.goto(d.url);
        await page.locator("#username").fill(d.Username);
        await page.locator("input#password").fill(d.Password);
        await page.getByRole("button",{name:"Submit"}).click();
        let title = await page.title();
        if(title==="Logged In Successfully | Practice Test Automation")
        {
            console.log("Valid Credentials");
        }
        else
            {
                 console.log("Invalid Credentials");
            }

            }
    
})

test.only("optimized code for above script",async({page})=>{
        for(let key in data)
        {
            console.log(key)
            for(let d of data[key])
            {
                    await page.goto(d.url);
                    await page.locator("#username").fill(d.Username);
                    await page.locator("input#password").fill(d.Password);
                    await page.getByRole("button",{name:"Submit"}).click();
                    let title = await page.title();
                         if(title==="Logged In Successfully | Practice Test Automation")
                             {
                                 console.log("Valid Credentials");
                             }
                        else
                             {
                                  console.log("Invalid Credentials");
                             }


            }
        }

})






