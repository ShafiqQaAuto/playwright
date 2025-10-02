import { Page } from "@playwright/test";
import logger from "./LoggerUtil";

export class ScreenshotUtil {
  private static screenshotCounter = 1;
  private static testName = "";

  /**
   * Set the current test name for organized screenshot naming
   */
  static setTestName(name: string) {
    this.testName = name.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
    this.screenshotCounter = 1;
  }

  /**
   * Take a screenshot with automatic naming and logging
   */
  static async takeScreenshot(
    page: Page, 
    description: string, 
    options: { fullPage?: boolean; path?: string } = {}
  ): Promise<string> {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const fileName = options.path || 
      `test-results/screenshots/${this.testName}-${String(this.screenshotCounter).padStart(2, '0')}-${description.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}.png`;
    
    await page.screenshot({
      path: fileName,
      fullPage: options.fullPage ?? true
    });

    logger.info(`Screenshot taken: ${description} -> ${fileName}`);
    this.screenshotCounter++;
    return fileName;
  }

  /**
   * Take screenshot on element
   */
  static async takeElementScreenshot(
    page: Page,
    selector: string,
    description: string
  ): Promise<string> {
    const element = page.locator(selector);
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const fileName = `test-results/screenshots/${this.testName}-element-${description.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}.png`;
    
    await element.screenshot({ path: fileName });
    logger.info(`Element screenshot taken: ${description} -> ${fileName}`);
    return fileName;
  }

  /**
   * Take comparison screenshots (before/after)
   */
  static async takeComparisonScreenshot(
    page: Page,
    description: string,
    action: () => Promise<void>
  ): Promise<{ before: string; after: string }> {
    const beforePath = await this.takeScreenshot(page, `before-${description}`);
    await action();
    const afterPath = await this.takeScreenshot(page, `after-${description}`);
    
    return { before: beforePath, after: afterPath };
  }
}

export default ScreenshotUtil;