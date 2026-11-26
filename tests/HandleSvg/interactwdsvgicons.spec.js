import{test} from "@playwright/test"
test("SVG Handling",async({page})=>{
    const URL="https://app.thetestingacademy.com/playwright/widgets/svg"
    test.describe("Interact with Icons",()=>{
        test.beforeEach(async({page})=>{
            await page.goto(URL);
        });
        test('Locate SVG root and Assert Visible',async({page})=>{
             
        })
    })
})