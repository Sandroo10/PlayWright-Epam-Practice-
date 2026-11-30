export class BasketPage {
  constructor(page) {
    this.page = page;
    this.link = page.getByTestId('nav-cart');
    this.indicator = page.getByTestId('cart-quantity');
    this.rows = page.getByRole('row');
  }

  async openFromNavigation() {
    await this.link.click();
  }

  productRow(productName) {
    return this.rows.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  productLabel(productName) {
    return this.productRow(productName).getByText(productName, { exact: true });
  }

  quantityFor(productName) {
    return this.productRow(productName).getByRole('spinbutton');
  }
}
