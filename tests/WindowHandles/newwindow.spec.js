import{test,expect} from "@playwright/test"
test("Single new Tab",async({browser})=>{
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
    await page.waitForTimeout(3000);
})

test("RedBus",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage()
    await page.goto("https://www.redbus.in/?gad_source=1&gad_campaignid=22479772058&gclid=CjwKCAiAleTYBhA6EiwA9YSDKSeftlTzq7I3daUHfFqifsRq2cg3PUy_Ht5VNk89b97sovFW4p7OnBoCJjoQAvD_BwE");
    let [page2]= await Promise.all([
     page.waitForEvent('popup'),
     page.locator("a[class='linkButton']").nth(2).click()]);
    await page2.locator('button[aria-label="Account"]').click();
    console.log(await page2.url());
    await expect(page2.url()).not.toBe("https://www.redbus.in/?gad_source=1&gad_campaignid=22479772058&gclid=CjwKCAiAleTYBhA6EiwA9YSDKSeftlTzq7I3daUHfFqifsRq2cg3PUy_Ht5VNk89b97sovFW4p7OnBoCJjoQAvD_BwE");
})

test("Flipkart-popup",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage()
    await page.goto("https://www.flipkart.com/");
    await page.locator(".b3wTlE").click();
    await page.locator('input[class="nw1UBF v1zwn26"]').first().fill("Shoes");
    await page.locator(".XFwMiH").first().click();
    let [shoesarray]=await Promise.all([
    page.waitForEvent('popup'),
    page.locator(".MZeksS").first().click()]);
     await shoesarray.locator("//div[text()='Add to cart']").click();
     await page.waitForTimeout(3000);
     await expect(shoesarray.url()).not.toBe("https://www.flipkart.com/");
})

// test("Multiple window",async({page})=>{
//     await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2");
//      let [window2]=await Promise.all([page.waitForEvent('popup'),
//       await page.click("//button[text()='Shop Now']")])
//      await window2.locator("//button[text()='Add to Cart']").click();
// })



test("Multiple Window Handling",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2");
    let [newwindow]= await Promise.all([
     page.waitForEvent('popup'),
     page.locator("//button[text()='Shop Now']").click()])
     await newwindow.locator("//button[text()='Add to Cart']").click()
})
