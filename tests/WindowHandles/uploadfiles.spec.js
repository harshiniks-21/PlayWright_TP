import{test,expect} from "@playwright/test"
import path from "path";
test("Uploaing single file",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
console.log(__dirname);
await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../uploadfiles/aa.xlsx"))
// await page.locator("#singleFileInput").setInputFiles("E:/Playwright_TP/tests/uploadfiles/resume.txt")
await page.getByRole("button",{name:"Upload Single File"}).click();

})

test.skip("Uploading Multiple Files",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles(["E:/Playwright_TP/tests/uploadfiles/resume.txt","E:/Playwright_TP/tests/uploadfiles/aa.xlsx"])
    await page.getByRole("button",{name:"Upload Multiple Files"}).click();

})


test("Upload single file from the local Storage",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").setInputFiles("C:/Users/DELL/OneDrive/Attachments/textfile.txt");
    await page.getByRole("button",{name:"Upload Single File"}).click();
  
}) 
test.only("Upload multiple files from local device",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/DELL/OneDrive/Attachments/textfile.txt","C:/Users/DELL/OneDrive/Attachments/Excel.xlsx"])
    //! Remove the attached Files.
    await page.locator("#multipleFilesInput").setInputFiles([]);
    await page.getByRole("button",{name:"Upload Multiple Files"}).click();
    await page.waitForTimeout(2000);
})


