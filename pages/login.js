import { expect } from '@playwright/test';

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = this.page.locator('[data-test="username"]');
        this.passwordInput = this.page.locator('[data-test="password"]');
        this.loginButton = this.page.locator('[data-test="login-button"]');
        this.loginErrorMessage = this.page.locator('[data-test="error"]');
    }

    async launchUrl(url) {
        await this.page.goto(url);
    }

    async fillUsername(username) {
        await this.usernameInput.fill(username);
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async getErrorMessage() {
        return  this.loginErrorMessage.textContent();
    }

    async validateErrorMessage(expectedMessage) {
        const errorMessage = await this.getErrorMessage();
        await expect(errorMessage).toBe(expectedMessage);
    }
}

export { LoginPage };
