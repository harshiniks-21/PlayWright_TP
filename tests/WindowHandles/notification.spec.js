import{test,expect} from "@playwright/test"
import { permission } from "node:process";
test("Notification pop-up handling",async({browser})=>{
    let Context=await browser.newContext({permissions:["notifications","microphone","geolocation","camera"]})
    let page=await Context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0&scenario=1");
    await page.getByRole("button",{name:'Notification'}).click();
    //* above lines are executing in the node.js
    //* now we're trying to switch the control inside a browser.
    //* every browser having it's own  javascript executor i i want to execute my set of code inside that browser js executor.
    //* what the evaluate does is it will execute the 1-6 lines in node.js and when it encounters evaluate it will pause the execution in node.js and switch the control to the browser.
    //* once the lines which are inside evaluate method completes the execution will continue in node.js 
    //below line is validation for permisssion status.
    let result=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`permissions:${result}`);
    //revoke all permission:
    Context.clearPermissions();
})
