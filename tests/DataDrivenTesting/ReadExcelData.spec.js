import{test,expect} from "@playwright/test"
import path from "path"
import excel from 'exceljs'

test("Read single data",async({page})=>{
    let workbook=new excel.Workbook();
    workbook.xlsx.readFile(path.join(__dirname,"../../ExcelData.xlsx"))









})
