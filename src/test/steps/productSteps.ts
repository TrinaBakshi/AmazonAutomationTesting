import { Given, setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/world";
import { ProductDetailsPage } from "../pageObjects/ProductDetailsPage";

setDefaultTimeout(60 * 1000);

Given("User navigates to the application", async function (this: CustomWorld) {
  await this.homePage.open();
});

When(
  "User types the desired {string} inside the search bar",
  async function (this: CustomWorld, productName: string) {
    await this.homePage.typeInSearchBar(productName);
  },
);

When("User selects the search button", async function (this: CustomWorld) {
  await this.homePage.selectSearchButton();
});

When(
  "User selects the {string} or {string} from the list",
  async function (
    this: CustomWorld,
    productName: string,
    productName1: string,
  ) {
    this.page = await this.homePage.selectItemFromSearchResult(
      productName,
      productName1,
    );
  },
);

Then(
  "product details page will be launched",
  async function (this: CustomWorld) {
    this.productDetailsPage = new ProductDetailsPage(this.page);
    await this.productDetailsPage.launchPage();
  },
);

When(
  "User selects the size of the product as {string}",
  async function (this: CustomWorld, speciification: string) {
    await this.productDetailsPage.selectSpecification(speciification);
  },
);

When(
  "User selects the style name of the product as {string}",
  async function (this: CustomWorld, style: string) {
    await this.productDetailsPage.selectStyle(style);
  },
);

When(
  "User selects the color of the product as {string}",
  async function (this: CustomWorld, color: string) {
    await this.productDetailsPage.selectColor(color);
  },
);

When(
  "User selects with exchange radio button as {string}",
  async function (this: CustomWorld, option: string) {
    await this.productDetailsPage.selectExchangeOption(option);
  },
);

When(
  "User clicks on choose phone to exchange button",
  async function (this: CustomWorld) {
    await this.productDetailsPage.choosePhoneToExchangeButton();
  },
);

When(
  "User selects brand as {string} from the drop down option",
  async function (this: CustomWorld, brand: string) {
    await this.productDetailsPage.selectBrandToExchange(brand);
  },
);

When(
  "User selects model as {string} from the drop down option",
  async function (this: CustomWorld, model: string) {
    await this.productDetailsPage.selectModelToExchange(model);
  },
);

When(
  "User selects RAM and storage as {string} from the drop down option",
  async function (this: CustomWorld, storage: string) {
    await this.productDetailsPage.selectStorageToExchange(storage);
  },
);

When(
  "User selects your phone condition as {string}",
  async function (this: CustomWorld, phoneCondition: string) {
    await this.productDetailsPage.selectPhoneConditionToExchange(
      phoneCondition,
    );
  },
);

When("User clicks on continue button", async function (this: CustomWorld) {
  await this.productDetailsPage.continueButtonToExchange();
});

When(
  "User enters IMEI number as {string}",
  async function (this: CustomWorld, imeiNumber: string) {
    await this.productDetailsPage.enterImeiNumberToExchange(imeiNumber);
  },
);

When("User clicks on verify button", async function (this: CustomWorld) {
  await this.productDetailsPage.verifyButtonToExchange();
});

When(
  "User clicks on Apply Exchange button",
  async function (this: CustomWorld) {
    await this.productDetailsPage.applyExchangeButton();
  },
);

When("User applies coupon", async function (this: CustomWorld) {
  await this.productDetailsPage.applyCoupon();
});

Then("Product price will be updated", async function (this: CustomWorld) {
  await this.productDetailsPage.displayUpdatedProductPrice();
});
