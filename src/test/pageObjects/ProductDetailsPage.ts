import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductDetailsPage extends BasePage {
  page!: Page;

  constructor(page: Page) {
    super(page);
  }

  async launchPage() {
    await expect(this.page.locator('//span[@id="productTitle"]')).toBeVisible({timeout:20000});
  }

  async selectSpecification(speciification: string) {
    await this.page
      .locator(
        `//div[@id="inline-twister-expander-content-size_name"]//span[contains(@class,"swatch-title-text-single-line") and normalize-space(text())="${speciification}"]/ancestor::li//input[@role="radio"]`,
      )
      .click();
  }

  async selectStyle(style: string) {
    const productStyle = this.page.locator(
      `//div[contains(@class, "swatch-container")]//span[normalize-space(text())="${style}"]//ancestor::li//input`,
    );
    await productStyle.click({ force: true }).catch(() => null);
  }

  async selectColor(color: string) {
    const productColor = this.page.locator(
      `//span[contains(@class,"slots")]//img[@alt="${color}"]`,
    );

    await productColor.click({ force: true }).catch(() => null);
  }

  async selectExchangeOption(option: string) {
    const chooseBtn = this.page.locator(
      `//h5[.//span[text()="${option}"]]//preceding-sibling::i`,
    );
    await chooseBtn.click();
    await chooseBtn.click();
  }

  async choosePhoneToExchangeButton() {
    const exchangeButton = this.page.locator(
      '//span[normalize-space(text())="Choose phone to exchange"]/preceding-sibling::input[@type="submit"]',
    );
    await exchangeButton.waitFor({ state: "visible" });
    await exchangeButton.click({ force: true }).catch(() => null);
  }

  async selectBrandToExchange(brand: string) {
    const dropDownBrand = this.page.locator(
      ` //h5[normalize-space(text())='Exchange your old product']//ancestor::div[@id='rightColumn']//span[contains(@class, "show")][.//span[text()="Select Brand"]]`,
    );
    await dropDownBrand.waitFor({ state: "visible" });
    await dropDownBrand.click();
    await this.page
      .locator(
        `//a[text()="${brand}"]/ancestor::li[contains(@class, "dropdown")]`,
      )
      .click();
  }

  async selectModelToExchange(model: string) {
    const dropdown = this.page.locator(
      `//h5[normalize-space(text())='Exchange your old product']//ancestor::div[@id='rightColumn']//span[contains(@class, "show")][.//span[text()="Select Model"]]`,
    );
    await dropdown.waitFor({ state: "visible" });
    await dropdown.click();
    await this.page
      .locator(
        `//a[text()="${model}"]/ancestor::li[contains(@class, "dropdown")]`,
      )
      .click();
  }

  async selectStorageToExchange(storage: string) {
    const dropdown = this.page.locator(
      `//h5[normalize-space(text())='Exchange your old product']//ancestor::div[@id='rightColumn']//span[contains(@class, "show")][.//span[text()="Select RAM and Storage"]]`,
    );
    await dropdown.waitFor({ state: "visible" });
    await dropdown.click();
    await this.page
      .locator(
        `//a[text()="${storage.replace("-", "|")}"]/ancestor::li[contains(@class, "dropdown")]`,
      )
      .click();
  }

  async selectPhoneConditionToExchange(phoneCondition: string) {
    await this.page
      .locator(
        `//h5[normalize-space(text())="${phoneCondition}"]/ancestor::label[@for="noBodyDamageCheckbox"]`,
      )
      .click();
  }

  async continueButtonToExchange() {
    await this.page
      .locator(
        '//span[normalize-space(text())="Continue"]//preceding-sibling::input[@type="submit"]',
      )
      .click();
  }

  async enterImeiNumberToExchange(imeiNumber: string) {
    await this.page
      .locator('//input[@placeholder="Enter IMEI number"]')
      .fill(imeiNumber);
  }

  async verifyButtonToExchange() {
    await this.page
      .locator(
        '//span[normalize-space(text())="Verify"]//preceding-sibling::input[@type="submit"]',
      )
      .click();
  }

  async applyExchangeButton() {
    await this.page
      .locator(
        '//span[normalize-space(text())="Apply Exchange"]//preceding-sibling::input[@type="submit"]',
      )
      .click();
  }

  async applyCoupon() {
    const applyCoupon = this.page.locator(
      '//span[normalize-space(text())="Apply Coupon"]//preceding-sibling::input[@type="submit"]',
    );

    if (await applyCoupon.isVisible({ timeout: 5000 }).catch(() => null)) {
      await applyCoupon.click();
    }
  }

  async displayUpdatedProductPrice() {
    const productPriceAfterDiscount = this.page.locator(
      '//span[@id="priceAfterBuyBackDiscount"]',
    );
    if (await productPriceAfterDiscount.isVisible()) {
      const price = (await productPriceAfterDiscount.textContent())?.trim();
      console.log("Price After Exchange: " + price);
    }
  }
}
