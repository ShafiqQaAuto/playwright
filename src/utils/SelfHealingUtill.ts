import { Page, Locator } from "@playwright/test";
import logger from "./LoggerUtil";

/**
 * Self-healing utility to find valid elements from multiple selector options
 * @param page - Playwright Page object
 * @param selectors - Array of selector strings to try
 * @returns Promise<Locator | null> - First valid locator found or null
 */
async function findValidElement(page: Page, selectors: string[]): Promise<Locator | null> {
  logger.info(`Starting self-healing element search with ${selectors.length} selectors`);
  
  for (let i = 0; i < selectors.length; i++) {
    const selector = selectors[i];
    logger.debug(`Trying selector ${i + 1}/${selectors.length}: ${selector}`);
    
    try {
      let locator: Locator;
      
      // Handle XPath selectors (starting with //)
      if (selector.startsWith('//')) {
        locator = page.locator(`xpath=${selector}`);
      } else {
        locator = page.locator(selector);
      }
      
      // Check if element exists and is visible
      await locator.waitFor({ state: 'visible', timeout: 2000 });
      
      logger.info(`Self-healing successful: Found element with selector: ${selector}`);
      return locator;
      
    } catch (error) {
      logger.debug(`Selector failed: ${selector} - ${error}`);
      continue;
    }
  }
  
  logger.error(`Self-healing failed: No valid element found from ${selectors.length} selectors`);
  return null;
}

export default findValidElement;