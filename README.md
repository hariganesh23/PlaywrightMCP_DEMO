# 🧪 Playwright Test Automation Framework

[![Playwright Tests](https://img.shields.io/badge/tests-playwright-green.svg)](https://playwright.dev/)
[![BDD](https://img.shields.io/badge/approach-BDD-blue.svg)](https://cucumber.io/)
[![Multi-Browser](https://img.shields.io/badge/browsers-chrome%20%7C%20firefox%20%7C%20webkit-orange.svg)](https://playwright.dev/docs/browsers)

A comprehensive test automation framework built with Playwright and Cucumber for modern web applications, featuring data-driven testing, cross-browser execution, and BDD approach.

## 🚀 Features

- **Page Object Model (POM)** - Maintainable test structure with reusable page objects
- **BDD with Cucumber** - Behavior-driven development using Gherkin syntax
- **Data-Driven Testing** - CSV-based test data management with utility functions
- **Cross-Browser Testing** - Support for Chromium, Firefox, and WebKit
- **Parallel Execution** - Fast test execution with configurable parallelization
- **HTML Reports** - Comprehensive test reporting with Playwright's built-in reporter
- **CI/CD Ready** - Configured for continuous integration environments

## 🏗️ Project Structure

```
📦 PlaywrightMCP_DEMO
├── 📁 pages/                    # Page Object Model classes
│   ├── login.js                 # Login page interactions
│   ├── home.js                  # Home page functionality
│   ├── cart.js                  # Shopping cart operations
│   ├── checkout.js              # Checkout process
│   └── ...                      # Additional page objects
├── 📁 tests/                    # Test specifications
│   ├── 📁 features/             # Cucumber feature files (BDD)
│   ├── 📁 step-definitions/     # Cucumber step definitions
│   ├── example.spec.js          # Sample Playwright tests
│   └── test-2.spec.js           # Data-driven test examples
├── 📁 testData/                 # Test data files
│   ├── testData.csv             # CSV test data
│   └── testData.js              # JavaScript test data
├── 📁 utils/                    # Utility functions
│   └── csvToJsonUtil.js         # CSV to JSON conversion utilities
├── 📁 specs/                    # Test planning documentation
├── 📁 test-results/             # Test execution results
├── 📁 playwright-report/        # HTML test reports
├── playwright.config.js         # Playwright configuration
├── cucumber.js                  # Cucumber configuration
└── package.json                 # Project dependencies
```

## 🛠️ Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **Git**

## ⚡ Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/PlaywrightMCP_DEMO.git
cd PlaywrightMCP_DEMO
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

## 🎯 Test Execution

### Run all Playwright tests

```bash
npm test
```

### Run tests in specific browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Cucumber BDD tests

```bash
npm run test:cucumber
```

### Run tests in headed mode (visible browser)

```bash
npx playwright test --headed
```

### Run specific test file

```bash
npx playwright test tests/example.spec.js
```

### Debug mode

```bash
npx playwright test --debug
```

## 📊 Test Reports

### View HTML Report

```bash
npx playwright show-report
```

### Generate Cucumber Report

```bash
npm run test:cucumber:report
```

Reports are automatically generated in:

- `playwright-report/` - Playwright HTML reports
- `test-results/` - Cucumber JSON reports

## 📈 Data-Driven Testing

The framework supports CSV-based data-driven testing:

### Example CSV structure (testData/testData.csv):

```csv
userId,name,email,phone
A001,Hari,Raj,4792681605
A002,John,Doe,4792681606
```

### Usage in tests:

```javascript
import { loadTestData, getTestDataByUserId } from "../utils/csvToJsonUtil.js";

const testUsers = loadTestData("testData.csv");
const user = getTestDataByUserId(testUsers, "A001");
```

## 🌐 Cross-Browser Configuration

Tests run on multiple browsers by default:

- **Chromium** (Chrome/Edge)
- **Firefox**
- **WebKit** (Safari)

Configure browsers in `playwright.config.js`:

```javascript
projects: [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  { name: "webkit", use: { ...devices["Desktop Safari"] } },
];
```

## 🔧 Configuration

### Playwright Configuration (`playwright.config.js`)

- Test directory: `./tests`
- Parallel execution: Enabled
- Retries: 2 (on CI)
- Reporter: HTML
- Trace: On first retry

### Cucumber Configuration (`cucumber.js`)

- Features: `tests/features/**/*.feature`
- Step definitions: `tests/step-definitions/**/*.js`
- Parallel workers: 2
- Formats: Progress bar, HTML, Pretty formatter

## 🚀 CI/CD Integration

The framework is configured for CI/CD with:

- Automatic retry on failure (CI environments)
- Parallel execution control
- Environment-specific configurations
- Comprehensive reporting

### GitHub Actions Example:

```yaml
- name: Run Playwright Tests
  run: npx playwright test

- name: Upload test results
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: playwright-report/
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Test Writing Guidelines

### Page Object Model

```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    // ... implementation
  }
}
```

### BDD Feature Files

```gherkin
Feature: User Login
  Scenario: Successful login
    Given I am on the login page
    When I enter valid credentials
    Then I should be redirected to dashboard
```

## 🛡️ Best Practices

- ✅ Use data-test attributes for stable selectors
- ✅ Implement proper wait strategies
- ✅ Follow Page Object Model pattern
- ✅ Write descriptive test names
- ✅ Use proper assertions
- ✅ Organize tests logically

## 📚 Documentation

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber Documentation](https://cucumber.io/docs/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ using Playwright & Cucumber**

For questions or support, please open an issue in this repository.
