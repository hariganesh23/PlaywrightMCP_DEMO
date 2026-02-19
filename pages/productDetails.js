
import { expect } from '@playwright/test';

class ProductDetailsPage {
    constructor(page) {
        this.page = page;

        this.itemName = this.page.locator('[data-test="inventory-item-name"]');
        this.itemPrice = this.page.locator('[data-test="inventory-item-price"]')
        this.addToCartButton = this.page.locator('[data-test="add-to-cart"]');
        this.cartIcon = this.page.locator('[data-test="shopping-cart-link"]');
        this.removeButton = this.page.locator('[data-test="remove"]');

    }

    async getItemName() {
        return this.itemName.textContent();
    }

    async getItemPrice() {
        return this.itemPrice.textContent();
    }

    async clickAddToCartButton() {
        return this.addToCartButton.click();
    }

    async clickCartIcon() {
        return this.cartIcon.click();
    }


    async validateItemName(expectedName) {
        const itemName = await this.getItemName();
        expect(itemName).toBe(expectedName);
    }

    async validateItemPrice(expectedPrice) {
        const itemPrice = await this.getItemPrice();
        expect(itemPrice).toBe(expectedPrice);
    }

    async validateRemoveButtonIsVisible() {
        await expect(this.removeButton).toBeVisible();
    }


}

export { ProductDetailsPage };
