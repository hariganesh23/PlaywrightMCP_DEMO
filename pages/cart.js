
import { expect } from '@playwright/test';
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartTitle = this.page.locator('[data-test="title"]');
        this.itemName = this.page.locator('[data-test="item-4-title-link"]');
        this.itemDesc = this.page.locator('[data-test="inventory-item-desc"]');
        this.itemPrice = this.page.locator('[data-test="inventory-item-price"]');
        this.removeButton = this.page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = this.page.locator('[data-test="checkout"]');
        this.itemQuantity = this.page.locator('[data-test="item-quantity"]');

    }

    async getItemName() {
        return this.itemName.textContent();
    }

    async validateItemName(expectedName) {
        const actualName = await this.getItemName();
        await expect(actualName).toBe(expectedName);
    }

    async getItemPrice() {
        return this.itemPrice.textContent();
    }

    async validateItemPrice(expectedPrice) {
        const actualPrice = await this.getItemPrice();
        await expect(actualPrice).toBe(expectedPrice);
    }   

    async isContinueShoppingButtonVisible() {
        return this.continueShoppingButton.isVisible();
    }

   
    async getItemQuantity() {
        return this.itemQuantity.textContent();
    }

    async validateItemQuantity(expectedQuantity) {
        const actualQuantity = await this.getItemQuantity();
        await expect(actualQuantity).toBe(expectedQuantity);
    }

     async clickCheckoutButton() {
        await this.checkoutButton.click();
    }

}

export { CartPage };
