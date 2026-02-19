
class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstName = this.page.locator('[data-test="firstName"]');
        this.lastName = this.page.locator('[data-test="lastName"]');
        this.postalCode = this.page.locator('[data-test="postalCode"]');
        this.continueButton = this.page.locator('[data-test="continue"]');

    }

    async getFirstName() {
        return this.firstName.textContent();
    }

    async getLastName() {
        return this.lastName.textContent();
    }

    async getPostalCode() {
        return this.postalCode.textContent();
    }

    async enterFirstName(expectedFirstName) {
        const actualName = await this.getFirstName();
        await this.firstName.fill(expectedFirstName);
    }

    async enterLastName(expectedLastName) {
        const actualName = await this.getLastName();
        await this.lastName.fill(expectedLastName);
    }

    async enterPostalCode(expectedPostalCode) {
        const actualCode = await this.getPostalCode();
        await this.postalCode.fill(expectedPostalCode);
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }

  
}

export { CheckoutPage };
