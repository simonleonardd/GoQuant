export const LoginPage = class loginPage {
    constructor(page) {
        this.page = page;
        this.userEmail = page.locator('input[name = "email"]');
        this.password = page.locator('input[type="password"]');
        this.loginButton = page.getByRole('button', {name: 'Sign In'});
    }

    async login(userEmail, password) {
        // Step: Perform login
        await this.userEmail.click();
        await this.userEmail.fill(userEmail);
        await this.password.click();
        await this.password.fill(password);
        await this.loginButton.click();
    }
}