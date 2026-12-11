import{test,expect} from "@playwright/test"
import path from "path";
test("Download Files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let [pro]=await Promise.all([
    page.waitForEvent("download"),
    await page.getByRole("button",{name:"Download"}).click()]);
    console.log(await pro.path());
    await page.waitForTimeout(4000);
})

    test.only("Downloadd Files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let [pro]=await Promise.all([
    page.waitForEvent("download"),
    await page.getByRole("button",{name:"Download"}).click()]);
    let downloadFolder="E:/Playwright_TP/tests/SavedownloadedFiles";
    let filename=pro.suggestedFilename();
    await pro.saveAs(path.join(downloadFolder,filename))
    })