import{test,expect} from "@playwright/test"
const URL="https://qajobfit.com/dashboard?tab=builder"

test.describe("Download the resume from PD session",()=>{

    test.beforeEach(async({page})=>{
        await page.goto(URL) 
    })
      test("fileDownload",async({page})=>{
        
        const [staticDownload]=await Promise.all([
            page.waitForEvent('download'),
            page.getByRole('button',{name:'pdf'}).click() 
        ])
        const fileName=staticDownload.suggestedFilename();
        await staticDownload.saveAs(`./tests/Filedownload/${fileName}`);





      })









})