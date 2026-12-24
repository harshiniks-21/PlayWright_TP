import{test,expect} from "playwright/test"
test("Dialogs Handling",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.getByRole('button',{name:'Simple Alert'}).click();
page.on("dialog",async(dialog)=>{
   console.log(await dialog.message())
    if (dialog.type()=='alert'){
     await dialog.accept()
    }else if(dialog.type()=='confirm'){
        await dialog.accept('OK');
    }else if(dialog.type()=='prompt'){
        console.log(await dialog.defaultValue());
        if(dialog.defaultValue()=="TOM")
            {
            console.log(await dialog.defaultValue())
            }
        else
            {
        await dialog.accept('Harshini');
            }
    }
})

    await page.getByRole('button',{name:'Simple Alert'}).click();
    await page.getByRole('button',{name:'Confirmation Alert'}).click();
    await expect (page.locator('#demo')).toHaveText('You pressed OK!');
    await page.getByRole('button',{name:'Prompt Alert'}).click();
    await expect (page.locator('#demo')).toHaveText('Hello Harshini! How are you today?')
    await page.waitForTimeout(3000);
})