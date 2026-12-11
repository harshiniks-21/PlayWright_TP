import { test } from "@playwright/test"
import path from  "path"
import excel from "exceljs"
test("Exceldata",async({ page }) => {
        let book=new excel.Workbook();
        //console.log(__dirname)
       const foldername= await __dirname;
       const filepath= await Excel.xlsx
       await book.xlsx.readFile(path.join(foldername,filepath));

})
