import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage{
  page!: Page;

  constructor(page: Page) {
   super(page);
  }

  async open() {
    await this.page.goto("https://www.amazon.in/");
  }

  async typeInSearchBar(productName: string){
    const searchBox = this.page.locator(
          '//input[@id="twotabsearchtextbox"]',
        );
        await searchBox.waitFor({ state: "visible" });
        await searchBox.fill(productName);
  }

  async selectSearchButton(){
    await this.page
        .locator('//input[@id="nav-search-submit-button"]')
        .click();
  }

  async selectItemFromSearchResult(productName: string, productName1: string){
    let item = this.page
          .locator(`//a//h2[contains(@aria-label,"${productName}")]`)
          .first();
    
        if (!(await item.isVisible({ timeout: 5000 }).catch(() => false))) {
          item = this.page
            .locator(`//a//h2[contains(@aria-label,"${productName1}")]`)
            .first();
        }
    
        const [newPage] = await Promise.all([
          this.page.context().waitForEvent("page"),
          item.click(),
        ])
          .then((result) => result)
          .catch(() => [null]);
    
        if (newPage) {
          await newPage.waitForLoadState("domcontentloaded");
          this.page = newPage;
        }
        return this.page;
  }
}
