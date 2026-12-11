import { test } from "@playwright/test"
import path from  "path"
import excel from "exceljs"
test("Exceldata",async({ page }) => {
        let book=new excel.Workbook();
        console.log(__dirname)
       await book.xlsx.readFile(path.join(__dirname,"Excel.xlsx"));
       let sheet=book.getWorksheet("Sheet5")
       if(!sheet)
       {
        sheet=book.addWorksheet("Sheet5");
       }
       
        sheet.getRow(1).getCell(1).value="Added the Value..!";
        await book.xlsx.writeFile(path.join(__dirname,"Excel.xlsx"))
})
//! get the data and store it in excel file.
test.only("auto-suggestion from amazon",async({page})=>{
        let book=new excel.Workbook();
        console.log(__dirname)
       await book.xlsx.readFile(path.join(__dirname,"Excel.xlsx"));
       let sheet=book.getWorksheet("Sheet5")
    if(!sheet)
       {
        sheet=book.addWorksheet("Sheet5");
       }
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in").fill("Shoes");
    await page.locator("div[role='row']").first().waitFor();
    let allopt=await page.locator("div[role='row']").allTextContents();
    console.log(allopt);
    for( let options of allopt)
    {
       let i= allopt.indexOf(options)
        sheet.getRow(1).getCell(i+1).value=options
    }
     await book.xlsx.writeFile(path.join(__dirname,"Excel.xlsx"))
})

