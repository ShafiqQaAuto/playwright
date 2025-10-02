import { expect, test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import logger from "../utils/LoggerUtil";
import ScreenshotUtil from "../utils/ScreenshotUtil";
import { decrypt } from "../utils/CryptojsUtil";

const authFile = "src/config/auth.json";

test("simple login test with self heal and screenshots", async ({ page }) => {
  ScreenshotUtil.setTestName("self-heal-login");
  
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  
  await ScreenshotUtil.takeScreenshot(page, "login-page-loaded");
  
  await loginPage.fillUsername_selfheal("demo_selfheal");
  
  await ScreenshotUtil.takeScreenshot(page, "self-heal-username-filled");
});

test("complete login test with detailed screenshots", async ({ page }) => {
  ScreenshotUtil.setTestName("complete-login");
  
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  
  await ScreenshotUtil.takeScreenshot(page, "initial-login-page");
  
  // Using plain text credentials for demo (replace with encrypted in production)
  await loginPage.fillUsername("shafiq.003623@agentforce.com");
  await ScreenshotUtil.takeScreenshot(page, "username-filled");
  
  await loginPage.fillPassword("21#Fishingcrescent");
  await ScreenshotUtil.takeScreenshot(page, "password-filled");
  
  const homePage = await loginPage.clickLoginButton();
  await ScreenshotUtil.takeScreenshot(page, "after-login-click");
  
  await homePage.expectServiceTitleToBeVisible();
  await ScreenshotUtil.takeScreenshot(page, "homepage-success");
  
  logger.info("Test for login is completed");
  await page.context().storageState({ path: authFile });
  logger.info("Auth state is saved");
});

test.skip("Login with auth file", async ({ browser }) => {
  const context = await browser.newContext({ storageState: authFile });
  const page = await context.newPage();
  await page.goto("https://orgfarm-8d6f83d2df-dev-ed.develop.my.salesforce.com/lightning/page/home");
});