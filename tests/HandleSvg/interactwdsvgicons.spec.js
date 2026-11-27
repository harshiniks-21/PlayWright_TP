import{test,expect} from "@playwright/test"

    const URL="https://app.thetestingacademy.com/playwright/widgets/svg"
    test.describe("Interact with Icons",()=>{
        test.beforeEach(async({page})=>{
            await page.goto(URL);
        });
        test('Locate SVG root and Assert Visible',async({page})=>{
              await page.locator('#circle-red').click()
              const output=  await page.locator('#shapes-output').innerText();
              expect(output).toContain('Red circle');
              await page.pause(); 
        })
    })
