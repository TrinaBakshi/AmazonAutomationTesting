import { setWorldConstructor, World } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, chromium } from "@playwright/test";
import { HomePage } from "../pageObjects/HomePage";
import { ProductDetailsPage } from "../pageObjects/ProductDetailsPage";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  homePage!: HomePage;
  productDetailsPage!: ProductDetailsPage;

  async init() {
    this.browser = await chromium.launch({
      headless: false,
      channel: "chrome",
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.homePage = new HomePage(this.page);
  }

  async cleanup() {
    await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
