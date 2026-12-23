import {test} from "@playwright/test"
test("ExplicitWait ",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("Shoes")
    await page.locator('//div[@role="row"]',{hasText: "for woman"}).waitFor()//!Explicit Wait-wait for 30sec.
    let a=await page.locator('//div[@role="row"]',{hasText: "for woman"}).allTextContents()
    console.log(a)
})

//!Wait for TimeOut.
test.skip("ExplicitWait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("Shoes").waitFor({timeout:2000})
    await page.locator('//div[@role="row"]',{hasText: "for woman"}).waitFor({timeout:3000})//!Explicit Wait.
    let a=await page.locator('//div[@role="row"]',{hasText: "for woman"}).allTextContents()
    console.log(a)
})

//!Wait for Selector
test.only("selector",async({page})=>{
    await page.goto("https://www.amazon.in/")
    //await page.locator("input#twotabsearchtextbox").waitFor({state:"visible",timeout:3000}).fill("Shoes")
    await page.waitForSelector("input#twotabsearchtextbox").fill("Shoes")
    await page.locator('//div[@role="row"]',{hasText: "for woman"}).waitFor()//!Explicit Wait.
    let a=await page.locator('//div[@role="row"]',{hasText: "for woman"}).allTextContents()
    console.log(a)
})

//!wait for Element state.
test.only("Element state",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").waitFor({state:"visible",timeout:3000}).fill("Shoes")
    await page.locator('//div[@role="row"]',{hasText: "for woman"}).waitFor()//!Explicit Wait.
    let a=await page.locator('//div[@role="row"]',{hasText: "for woman"}).allTextContents()
    console.log(a)
})

    