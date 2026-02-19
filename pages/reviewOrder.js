
import { expect } from '@playwright/test';
class ReviewOrderPage {
    constructor(page) {
        this.page = page;
        this.finishButton = this.page.locator('[data-test="finish"]');
        this.paymentInfoLabel = this.page.locator('[data-test="payment-info-label"]');
        this.shippingInfoLabel = this.page.locator('[data-test="shipping-info-label"]');
        this.totalInfoLabel = this.page.locator('[data-test="total-info-label"]');
        this.subTotalValue = this.page.locator('[data-test="subtotal-label"]');
        this.taxLabel = this.page.locator('[data-test="tax-label"]');
        this.totalLabel = this.page.locator('[data-test="total-label"]');
        this.orderCompleteLabel = this.page.locator('[data-test="complete-header"]');
        this.orderCompleteText = this.page.locator('[data-test="complete-text"]');
        this.backToProductsButton = this.page.locator('[data-test="back-to-products"]');
    }

    async isPaymentInfoVisible() {
        return this.paymentInfoLabel.isVisible();
    }

    async isShippingInfoVisible() {
        return this.shippingInfoLabel.isVisible();
    }

    async validateSubTotalInfo(orderSubTotal) {
        const actualSubTotal = await this.subTotalValue.textContent();
        expect(actualSubTotal.slice(12)).toEqual(orderSubTotal);
    }

    async validateTaxInfo(orderTax) {
        const actualTax = await this.taxLabel.textContent();
        expect(actualTax.slice(5)).toEqual(orderTax);
    }

    async isOrderTotalVisible() {
        return this.totalInfoLabel.isVisible();
    }

    async isOrderCompleteLabelVisible() {
        return this.orderCompleteLabel.isVisible();
    }

    async isOrderCompleteTextVisible() {
        return this.orderCompleteText.isVisible();
    }

    async isBackToProductsButtonVisible() {
        return this.backToProductsButton.isVisible();
    }

    async clickFinishButton() {
        await this.finishButton.click();
    }

}

export { ReviewOrderPage };
