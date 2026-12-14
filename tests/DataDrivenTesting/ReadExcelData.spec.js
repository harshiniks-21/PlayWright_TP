import{test,expect} from "@playwright/test"
import path from "path"
import excel from 'exceljs'

test("Read single data",async({page})=>{
    let workbook=new excel.Workbook();
     await workbook.xlsx.readFile(path.join(__dirname,"../../TestData/ExcelData.xlsx"))
    let Worksheet= await workbook.getWorksheet("Sheet1");
    //!let row=await Worksheet.getCell("A1").value;
    //! or
    let row=Worksheet.getRow(1).getCell(1).value;
    console.log(row);
})


test("Multiple data from excel file",async({page})=>{
    //Multi-data
    let workbook=new excel.Workbook();
    await workbook.xlsx.readFile(path.join(__dirname,"../../TestData/ExcelData.xlsx"));
    let Worksheet=await workbook.getWorksheet("Multi-data");
    for(let row=1;row<=Worksheet.actualRowCount;row++)
        {
            for(let column=1;column<=Worksheet.actualColumnCount;column++)
            {
                    let data=Worksheet.getRow(row).getCell(column).toString();
                    console.log(data);
            }
    }
})
//! column wise:
test("Multiple data from excel file-column wise",async({page})=>{
    //Multi-data
    let workbook=new excel.Workbook();
    await workbook.xlsx.readFile(path.join(__dirname,"../../TestData/ExcelData.xlsx"));
    let Worksheet=await workbook.getWorksheet("Multi-data");
    for(let column=1;column<=Worksheet.actualColumnCount;column++)
        {
            for(let row=1;row<=Worksheet.actualRowCount;row++)
            {
                    let data=Worksheet.getRow(row).getCell(column).toString();
                    console.log(data);
            }
    }
})

test.only("Pass Test Data to an application",async({page})=>{
    let workbook=new excel.Workbook();
    await workbook.xlsx.readFile(path.join(__dirname,"../../TestData/OrangeHrm.xlsx"));
    let worksheet=workbook.getWorksheet("Login-cred");
    let alldata=[]
        for(let row=1; row<=worksheet.actualRowCount; row++)
            {
               let r=worksheet.getRow(row);
               let url= r.getCell(1).toString();
               let usn=r.getCell(2).toString();
               let pwd=r.getCell(3).toString();
               alldata.push({
                url:url,
                usn:usn,
                pwd:pwd
            });
            }
            console.log(alldata);
            // await page.goto(alldata[0].url)
            // await page.getByPlaceholder("Username").fill(alldata[0].usn);
            // await page.getByPlaceholder("Password").fill(alldata[0].pwd);
            // await page.getByRole("button",{name:"Login"}).click();
            //!or
            for(let d of alldata)
            {
                await page.goto(d.url)
                await page.getByPlaceholder("Username").fill(d.usn);
                await page.getByPlaceholder("Password").fill(d.pwd);
                await page.getByRole("button",{name:"Login"}).click();
            }

        
})

