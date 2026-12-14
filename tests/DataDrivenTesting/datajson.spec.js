import{test,expect} from "@playwright/test"
import path from "path"
import fs from "fs"
//? fs[File System] is a module which comes with nodejs =>it will provide some of API's through which we can read,write,delete or modify the files.
let datafile=fs.readFileSync('E:/Playwright_TP/TestData/Singelsetdata.json')
let data=JSON.parse(datafile);
// test("Fetch Single Data from Json file",async({page})=>{
//     data.forEach(d=>{
//         console.log(d.greet)
//     });

// })
test("Fetch the credentials from json",async({page})=>{
    await page.goto(data.url);
    await page.locator("#username").fill(data.Username);
    await page.locator('#password').fill(data.Password);
    await page.getByRole('button',{name:'Submit'}).click();
   let title=await page.title();
   console.log(title)
   if(title==="Logged In Successfully | Practice Test Automation")
   {
    console.log("valid Credentials")
   }
   else
   {
        console.log("Invalid Credentials")
   }
})
test.only("Multiple set of data",async({page})=>{
    //  await data.forEach(d => {
    //     let url=d.url
    //     let username=d.Username
    //     let password=d.Password
    //     page.goto("url")
    for( let testdata of data){
       let url= testdata.url
       let username=testdata.Username
       let password=testdata.Password
        await page.goto(url)
        await page.locator("#username").fill(username);
        await page.locator('#password').fill(password);
        await page.getByRole('button',{name:'Submit'}).click();
    }
    });

