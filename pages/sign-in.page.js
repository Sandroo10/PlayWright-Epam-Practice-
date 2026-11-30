export class SignInPage {
  constructor(page) {
    this.link = page.getByTestId('nav-sign-in');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.submitButton = page.getByTestId('login-submit');
    this.invalidCredentialsMessage = page.getByText('Invalid email or password', { exact: true });
  }

  async openFromNavigation() {
    await this.link.click();
  }

  async signIn(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
