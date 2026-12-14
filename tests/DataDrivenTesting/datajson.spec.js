import{test,expect} from "@playwright/test"
import path from "path"
import fs from "fs"
//? fs[File System] is a module which comes with nodejs =>it will provide some of API's through which we can read,write,delete or modify the files.
fs.readFileSync('E:/Playwright_TP/TestData/Singelsetdata.json')
test("Fetch Data from Json file",async({page})=>{





})