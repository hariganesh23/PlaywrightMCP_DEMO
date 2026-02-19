export const loginTestData = {
  url: 'https://www.saucedemo.com/',
  validCredentials: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  invalidCredentials: {
    username: 'test',
    password: 'test',
  },
  expectedErrorMessage: 'Epic sadface: Username and password do not match any user in this service',
  expectedItemName: 'Sauce Labs Backpack',
  expectedItemPrice: '$29.99',
  expectedItemQuantity: '1',
  expectedSubTotal: '$29.99',
  expectedTax: '$2.40',
  expectedTotal: '$32.39',
};
