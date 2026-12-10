import{test,expect} from "@playwright/test";
// test("Handling Frames",async({page})=>{
//     await page.goto("https://ui.vision/demo/webtest/frames/");
//     //*--------------total frames---------------
//     let frames=await page.frames();
//     console.log(frames.length);
//     for( let  frame of frames){
//        console.log(await frame.title())
//     }
//    console.log(await page.title())

//*Approach-1 Frame Method(frame()-name,url)
// test("Handling Frames by Frame methods",async({page})=>{
//     await page.goto("https://ui.vision/demo/webtest/frames/");
//    let url= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
//    await url.locator('input[type="text"]').fill("Hi");
//    await expect(await url.locator('input[type="text"]').inputValue()).toContain("Hi")
// })

//*Approach-2 frameLocator();
test("HandlingFrame by using FrameLocator",async({page})=>{
     await page.goto("https://ui.vision/demo/webtest/frames/");
     let text2= await page.frameLocator('frame[src="frame_2.html"]').locator('input[name="mytext2"]');
     await text2.fill("Frame-2");
     await page.waitForTimeout(3000);
     //*Approach-3 Locator and then switch.
     
     let frame2=await page.locator('//frame[@src="frame_2.html"]').contentFrame();
     //? above line will  return the frame object of the locatorwhich we are passing and below line will try to find the locator.
     await frame2.locator('//input[@name="mytext2"]').fill("ContentFrame");
     await page.waitForTimeout(2000);
})



