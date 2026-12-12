import{test,expect} from "@playwright/test"
import path from "path";
import fs from "fs";
test("Download Files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let [pro]=await Promise.all([
    page.waitForEvent("download"),
    await page.getByRole("button",{name:"Download"}).click()]);
    console.log(await pro.path());
    await page.waitForTimeout(4000);
})

    test("Downloadd Files",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let [pro]=await Promise.all([
    page.waitForEvent("download"),
    await page.getByRole("button",{name:"Download"}).click()]);
    let downloadFolder="E:/Playwright_TP/tests/SavedownloadedFiles";
    let filename=pro.suggestedFilename();
    await pro.saveAs(path.join(downloadFolder,filename))
    })

    //! download to the local folder.
    test("Download the File into local folder",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let [pro]=await Promise.all([
    page.waitForEvent("download"),
    await page.getByRole("button",{name:"Download"}).click()]);
    let downloadFolder="C:/Users/DELL/OneDrive/Mynotes";
    let filename=pro.suggestedFilename();
    await pro.saveAs(path.join(downloadFolder,filename))
    })
    

    //!without using Promise.all()
     test.only("Download the File without using Promise.all",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Hi");
    let download=page.waitForEvent("download");
    await page.getByRole("button",{name:"Download"}).click();
    let pro=await download;
    let downloadFolder="C:/Users/DELL/OneDrive/Mynotes";
    let filename=pro.suggestedFilename();
    await pro.saveAs(path.join(downloadFolder,filename))
    let fullpath = path.join(downloadFolder,filename)
    //!Verify the file is downloaded in a specified path or not.
        if(fs.existsSync(fullpath))
        {
            console.log(`file exists :${fullpath}`)
        }
        else
        {
            console.log(`No such File or Directory`)
        }
    })
