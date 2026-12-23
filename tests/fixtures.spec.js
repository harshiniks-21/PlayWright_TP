//! Fixtures:
//* A Fixture is a reusable piece of Set-Up code that prepares something before a Test Starts
//* and closes immediatly after the Test Ends. 
//? It helps us to Avoid Writing the same Set-up code again and again.for ex:=>almost every test needs to open a browser,creates a new page.
//!Page fixture
import{test} from "@playwright/test"
// test("fixtures",async({page})=>{
// await page.goto("https://www.google.com/");
// })
//!Browser Fixture.
// test("fixtures",async({browser})=>{
// // await page.goto("https://www.google.com/");
// let context= await browser.newContext();
// let page =await context.newPage();
// await page.goto("https://www.google.com/");
// })
//! Browser Name.
test("fixtures",async({browserName,browser})=>{
// await page.goto("https://www.google.com/");
console.log(browserName)
let context= await browser.newContext();
let page =await context.newPage();
await page.goto("https://www.google.com/");
})
