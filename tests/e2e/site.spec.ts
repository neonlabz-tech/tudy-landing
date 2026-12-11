import { test,expect,type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("desktop navigation, annual charges and package prefill",async({page})=>{
  await page.goto("/");
  await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Pricing"}).click();
  await expect(page.locator(".plan")).toHaveCount(4);
  await expect(page.getByText("LKR 2,990")).toBeVisible();
  await page.getByRole("radio",{name:/Annual/}).check();
  for (const amount of ["28,704","57,504","95,904"]) await expect(page.getByText("LKR " + amount + " charged annually")).toBeVisible();
  await page.getByRole("link",{name:"Choose Growth"}).click();
  await expect(page.getByLabel("Interested package")).toHaveValue("growth");
});
test("mobile menu and FAQ with keyboard",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const menu=page.getByLabel("Menu",{exact:true});
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Features"}).click();
  await expect(page.getByRole("heading",{name:"Tuition management features"})).toBeVisible();
  await page.goto("/faq");
  const question=page.getByText("How does QR attendance work?",{exact:true});
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText(/Staff scan the student/)).toBeVisible();
});
test("portal paths, crawl directives, metadata, 404 and sitemap links",async({page,request})=>{
  await page.goto("/login");
  for(const [role,path] of [["administrator","/login"],["teacher","/teacher/login"],["student","/student/login"]]) {
    await expect(page.getByRole("link",{name:"Open " + role + " login"})).toHaveAttribute("href","https://portal.example.test" + path);
  }
  const missing=await request.get("/features/unknown-feature");
  expect(missing.status()).toBe(404);
  expect((await request.get("/made-up-page")).status()).toBe(404);
  const robots=await (await request.get("/robots.txt")).text();
  expect(robots).toContain("User-Agent: OAI-SearchBot");
  expect(robots).toContain("User-Agent: GPTBot");
  const sitemap=await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/book-demo/thanks");
  for (const [,location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    expect((await request.get(new URL(location).pathname)).status(),location).toBe(200);
  }
  await page.goto("/");
  const canonical=await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(new URL(canonical ?? "").href).toBe("https://tudy.example.test/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content","https://tudy.example.test/social");
  expect((await request.get("/social")).headers()["content-type"]).toContain("image/png");
  for (const script of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(JSON.parse(script)["@context"]).toBe("https://schema.org");
});
test("homepage and pricing have no horizontal overflow at all requested viewports",async({page})=>{
  const sizes=[[320,568],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]];
  for(const path of ["/","/pricing"]){
    await page.goto(path);
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height});
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      expect(overflow,path + " at " + width).toBeLessThanOrEqual(1);
    }
  }
});
test("automated WCAG checks across representative pages",async({page})=>{
  for(const path of ["/","/pricing","/book-demo","/login"]){
    await page.goto(path);
    await page.locator("main h1").waitFor();
    const scan=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    expect(scan.violations.map(({id,nodes})=>({id,targets:nodes.map(({target})=>target)})),path).toEqual([]);
  }
});
async function fillDemo(page:Page,email:string){
  await page.getByLabel("Full name").fill("Sample Person");
  await page.getByLabel("Institute or class name").fill("Test Institute");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Phone or WhatsApp number").fill("+94 77 000 0000");
  await page.getByLabel("District or city").fill("Colombo");
  await page.getByLabel("Approximate student count").selectOption("100-299");
  await page.getByRole("checkbox").check();
}
test("form validation, receiver failure and accepted sandbox submission",async({page})=>{
  test.setTimeout(90_000);
  await page.goto("/book-demo");
  const submit=page.getByRole("button",{name:"Send demo request"});
  await submit.click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await fillDemo(page,"reject@example.test");
  await submit.click();
  await expect(page.getByText("We could not deliver your request.")).toBeVisible({timeout:25_000});
  await fillDemo(page,"accepted@example.test");
  await submit.click();
  await expect(page.getByRole("heading",{name:"Request received"})).toBeVisible({timeout:25_000});
  await expect(page).toHaveURL("/book-demo/thanks");
});

test("class-day steps and role previews switch on the homepage",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  await page.getByRole("link",{name:"See how it works"}).click();
  await expect(page).toHaveURL(/#class-day$/);
  const steps=page.getByRole("group",{name:"Class day workflow"});
  await steps.getByText("Confirm attendance").click();
  await expect(page.getByRole("heading",{name:"Attendance recorded"})).toBeVisible();
  await steps.getByRole("radio",{name:"Confirm attendance"}).press("ArrowRight");
  await expect(page.getByRole("heading",{name:"Fee record open"})).toBeVisible();
  const portals=page.getByRole("group",{name:"Tudy portal"});
  await portals.getByText("Teacher",{exact:true}).click();
  await expect(page.getByRole("link",{name:"Explore the teacher portal"})).toBeVisible();
  await portals.getByText("Student",{exact:true}).click();
  await expect(page.getByRole("link",{name:"Explore the student portal"})).toBeVisible();
});

test("QR animation plays visibly and can be replayed",async({page})=>{
  await page.goto("/#class-day");
  const play=page.getByRole("button",{name:"Play QR animation"});
  for(let run=0;run<2;run++){
    await play.click();
    await expect(page.locator(".qr-playing .scan-preview")).toBeVisible();
    await expect(page.getByRole("heading",{name:"Attendance recorded"})).toBeVisible();
    await expect(play).toBeFocused();
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await play.click();
  await expect(page.getByRole("heading",{name:"Attendance recorded"})).toBeVisible();
  await expect(page.locator(".qr-playing")).toHaveCount(0);
});


test("contact form prefills the package and sends a message without demo-only fields",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/contact?plan=enterprise");
  const form=page.getByRole("form",{name:"Contact sales"});
  await expect(form.getByLabel("Interested in")).toHaveValue("enterprise");
  const phone=form.getByLabel("Phone or WhatsApp number");
  await expect(phone).toHaveAttribute("placeholder","+94 77 123 4567");
  await expect(form.getByLabel("Approximate student count")).toHaveCount(0);

  await form.getByRole("button",{name:"Send message"}).click();
  await expect(form.getByLabel("Full name")).toBeFocused();

  await form.getByLabel("Full name").fill("Sample Contact");
  await form.getByLabel("Email address").fill("contact-test@example.test");
  await phone.fill("+94 77 000 0000");
  await form.getByLabel("Message").fill("Please tell me more about the Enterprise package.");
  await form.getByRole("checkbox").check();
  await form.getByRole("button",{name:"Send message"}).click();
  await expect(page.getByRole("status")).toContainText("Message sent.");
  await expect(page).toHaveURL(/\/contact\?plan=enterprise$/);
});
