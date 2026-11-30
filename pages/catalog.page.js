export class CatalogPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.productNames = page.locator('[data-test^="product-"]').getByTestId('product-name');
  }

  async open() {
    await this.page.goto('/');
  }

  async search(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  productNamed(productName) {
    return this.productNames.and(this.page.getByText(productName, { exact: true }));
  }

  async openProduct(productName) {
    await this.productNamed(productName).click();
  }
}
