import{test,expect} from "@playwright/test"
test("Nested Frames",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
     let frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
     let action=frame3.frameLocator("//iframe").locator("div[class='AB7Lab Id5V1']").nth(1)
     await action.click();
     await page.waitForTimeout(2000);


})