import{test,expect} from "@playwright/test"
test.skip("Single new Tab",async({browser})=>{
     let context=await browser.newContext();
     let page1=await context.newPage()
     await page1.goto("https://www.amazon.in/");
     let page2=await context.newPage();
     await page2.goto("https://www.flipkart.com/")
})

test.only("Flipkart",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.locator(".b3wTlE").click();
    await page.locator('input[class="nw1UBF v1zwn26"]').first().fill("Shoes");
    await page.locator(".XFwMiH").first().click();
    
    await page.locator(".MZeksS").first().click();

})


test("Multiple window",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2");
     let [window2]=await Promise.all([page.waitForEvent('popup'),
      await page.click("//button[text()='Shop Now']")])
     await window2.locator("//button[text()='Add to Cart']").click();
})