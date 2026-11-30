export class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.price = page.getByTestId('unit-price');
    this.description = page.getByTestId('product-description');
    this.addToBasketButton = page.getByTestId('add-to-cart');
  }

  heading(productName) {
    return this.page.getByRole('heading', { name: productName, exact: true });
  }

  async addToBasket() {
    await this.addToBasketButton.click();
  }
}
