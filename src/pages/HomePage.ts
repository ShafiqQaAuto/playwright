import { Page, expect } from "@playwright/test";
import logger from "../utils/LoggerUtil";
import ContactPage from "./ContactPage";
import CasePage from "./CasePage";

export default class HomePage {
  private readonly serviceTitleLocator = "Service";
  private readonly contactsLinkLocator = "Contacts";
  private readonly casesLinkLocator = "Cases";

  constructor(private page: Page) {}

  async expectServiceTitleToBeVisible() {
    await expect(this.page.getByTitle(this.serviceTitleLocator)).toBeVisible({
      timeout: 15000,
    }).catch((error) => {
      logger.error(`Error clicking login button: ${error}`);
      throw error;
    }).then(()=>logger.info("Service Title is visible"));
  }

  async navigateToContactTab(){
    await expect(this.page.getByRole("link", { name: this.contactsLinkLocator })).toBeVisible();
    logger.info("Contacts Tab is visible")
    await this.page.getByRole("link", { name: this.contactsLinkLocator }).click();
    logger.info("Contacts Tab is clicked")
    return new ContactPage(this.page);
  }

  async navigateToCaseTab(){
    await expect(this.page.getByRole("link", { name: this.casesLinkLocator })).toBeVisible();
    logger.info("Cases Tab is visible")
    await this.page.getByRole("link", { name: this.casesLinkLocator }).click();
    logger.info("Cases Tab is clicked")
    return new CasePage(this.page);
  }
}
