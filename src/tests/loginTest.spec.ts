import { expect, test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import logger from "../utils/LoggerUtil";
import { decrypt } from "../utils/CryptojsUtil";

const authFile = "src/config/auth.json";

test("simple login test with self heal", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  
  // Screenshot: Login page loaded
  await page.screenshot({ path: 'test-results/screenshots/login-page-loaded.png', fullPage: true });
  logger.info("Screenshot taken: Login page loaded");
  
  await loginPage.fillUsername_selfheal("demo_selfheal");
  
  // Screenshot: After self-healing username fill
  await page.screenshot({ path: 'test-results/screenshots/self-heal-username-filled.png', fullPage: true });
  logger.info("Screenshot taken: Self-healing username filled");
});

test("simple login test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  
  // Screenshot: Initial login page
  await page.screenshot({ path: 'test-results/screenshots/01-login-page.png', fullPage: true });
  logger.info("Screenshot taken: Initial login page");
  
  // Using plain text credentials for demo (replace with encrypted in production)
  await loginPage.fillUsername("shafiq.003623@agentforce.com");
  
  // Screenshot: Username filled
  await page.screenshot({ path: 'test-results/screenshots/02-username-filled.png', fullPage: true });
  logger.info("Screenshot taken: Username filled");
  
  await loginPage.fillPassword("21#Fishingcrescent");
  
  // Screenshot: Password filled (will be masked)
  await page.screenshot({ path: 'test-results/screenshots/03-password-filled.png', fullPage: true });
  logger.info("Screenshot taken: Password filled");
  
  const homePage = await loginPage.clickLoginButton();
  
  // Screenshot: After login button click (loading/transition)
  await page.screenshot({ path: 'test-results/screenshots/04-after-login-click.png', fullPage: true });
  logger.info("Screenshot taken: After login button click");
  
  await homePage.expectServiceTitleToBeVisible();
  
  // Screenshot: Successfully logged in homepage
  await page.screenshot({ path: 'test-results/screenshots/05-homepage-success.png', fullPage: true });
  logger.info("Screenshot taken: Homepage loaded successfully");
  
  logger.info("Test for login is completed");
  await page.context().storageState({ path: authFile });
  logger.info("Auth state is saved");
});

test.skip("Login with auth file", async ({ browser }) => {
  const context = await browser.newContext({ storageState: authFile });
  const page = await context.newPage();
  await page.goto(
    "https://mukunthanr2-dev-ed.lightning.force.com/lightning/page/home"
  );
  await expect(page.getByRole("link", { name: "Accounts" })).toBeVisible();
});