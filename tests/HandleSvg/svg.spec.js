import {test} from "@playwright/test"
const URL="https://www.flipkart.com/"
test.describe('FlipKart search Via SVG',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(URL);
    })
    test('TC01 @smoke',async({page})=>{
        await page.locator('//span[@role="button"]').click()
        await page.locator('//input[@name="q"]').first().fill("macmini");
        const svgElements=page.locator('svg');
        await svgElements.first().click();
        const result=await page.locator("//div[contains(@data-id,'MP') or contains(@data-id,'COM') or contains(@data-id,'CPU')]/div/a[2]")
        const count=await result.count(); 
        for(let i=0;i<count;i++)
            {
                const title=await result.nth(i).allTextContents();
                console.log(title);
                console.log(await result.allTextContents())
            }  
        await page.pause();


    })
})