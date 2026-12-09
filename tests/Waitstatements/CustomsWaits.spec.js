import{test,expect} from "@playwright/test"
test("Customs Waits",async({page})=>{
    await page.goto("https://www.amazon.in")
    await page.locator("input#twotabsearchtextbox").fill("HP laptop")
    await page.waitForFunction(()=>{let z=document.querySelectorAll('.s-suggestion-container')
        return z.length>2})//this will support for only CSS Selectors.
    let a=await page.locator("div[class='s-suggestion-container']").allTextContents()
    console.log(a)
})

test.only("Customs wait for URL Load",async({page})=>{
    await page.goto("https://www.amazon.in");
    await page.waitForFunction(()=>{return document.readyState==="complete"})
    await page.locator("input#twotabsearchtextbox").fill("HP laptop")

})