import {test,expect} from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import {modules} from "../lib/navigation";
const out=path.resolve("docs/screenshots");fs.mkdirSync(out,{recursive:true});
test("all twelve modules render with authentic screenshot evidence",async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 for(const [i,m] of modules.entries()){
  await page.goto(m[0]==="overview"?"/":"/"+m[0]);await expect(page.getByRole("heading",{name:m[1],exact:true})).toBeVisible();await page.waitForTimeout(350);
  await page.screenshot({path:path.join(out,String(i+1).padStart(2,"0")+"-"+m[0]+".png"),fullPage:true});
 }
 expect(errors).toEqual([]);
});
test("period selection persists; reports filter, paginate and export",async({page})=>{
 await page.goto("/reports");await expect(page.getByText("12 records · Page 1 of 2")).toBeVisible();
 await page.getByRole("button",{name:"Next",exact:true}).click();await expect(page.getByText("12 records · Page 2 of 2")).toBeVisible();
 await page.getByLabel("Reporting period").selectOption("Q1 2026");await expect(page.getByText("3 records · Page 1 of 1")).toBeVisible();
 await page.getByLabel("Filter month").fill("Feb");await expect(page.getByText("1 records · Page 1 of 1")).toBeVisible();
 const d=page.waitForEvent("download");await page.getByRole("button",{name:"Export filtered CSV"}).click();expect((await d).suggestedFilename()).toBe("indigo-reports-Q1-2026.csv");
 await page.goto("/balance-sheet");await expect(page.getByLabel("Reporting period")).toHaveValue("Q1 2026");await expect(page.getByText("Balanced",{exact:true})).toBeVisible();
});
test("forecast assumptions and project calculator recompute, export",async({page})=>{
 await page.goto("/forecasting");const kpi=page.locator(".stat strong").first();const before=await kpi.textContent();await page.getByLabel("Revenue growth").fill("20");await expect(kpi).not.toHaveText(before!);await page.getByRole("button",{name:"Reset assumptions"}).click();await expect(kpi).toHaveText(before!);
 await page.goto("/capital-budgeting");const npv=page.locator(".stat strong").first(),v=await npv.textContent();await page.getByLabel("Year 1 cash flow").fill("20");await expect(npv).not.toHaveText(v!);await page.getByRole("button",{name:"Reset project"}).click();await expect(npv).toHaveText(v!);const d=page.waitForEvent("download");await page.getByRole("button",{name:"Export CSV",exact:true}).click();expect((await d).suggestedFilename()).toBe("indigo-capital-budgeting-planning.csv");
});
test("theme, search navigation and responsive layout",async({page})=>{
 await page.goto("/");await page.getByRole("button",{name:"Switch to dark mode"}).click();await expect(page.locator("html")).toHaveClass("dark");await page.reload();await expect(page.locator("html")).toHaveClass("dark");await page.waitForTimeout(350);await page.screenshot({path:path.join(out,"13-dark-mode.png"),fullPage:true});
 await page.keyboard.press("Control+k");await expect(page.getByRole("dialog")).toBeVisible();await page.getByLabel("Search modules",{exact:true}).fill("cash");await page.getByRole("dialog").getByRole("link",{name:"Cash Flow",exact:true}).click();await expect(page).toHaveURL(/cash-flow/);
 await page.getByRole("button",{name:"Switch to light mode"}).click();await page.setViewportSize({width:390,height:844});await page.getByRole("button",{name:"Open navigation"}).click();await page.getByRole("link",{name:"Executive Overview",exact:true}).click();await expect(page.getByRole("heading",{name:"Executive Overview",exact:true})).toBeVisible();await page.waitForTimeout(350);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);await page.screenshot({path:path.join(out,"14-mobile.png"),fullPage:true});
});
