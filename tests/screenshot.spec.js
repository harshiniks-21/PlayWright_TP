import{test,expect} from "@playwright/test"
test("Screenshot",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.screenshot({
        path: 'screenshot.png',
        fullPage:true
     });
})

test.only("ElementSS",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.waitForTimeout(2000);
    await page.getByRole('button',{name:'Submit'}).screenshot({path: 'screenshot.png'});
})
