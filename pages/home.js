
import { expect } from '@playwright/test';
class HomePage {
    constructor(page) {
        this.page = page;

        this.itemName = this.page.locator('[data-test="item-4-title-link"]');

    }

    async getItemName() {
        return this.itemName.textContent();
    }

    async clickItemName() {
        return this.itemName.click();
    }

    async validateItemName(expectedName) {
        const itemName = await this.getItemName();
        await expect(itemName).toBe(expectedName);
    }
}

export { HomePage };
