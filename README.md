# Amazon Playwright Automation

## 📌 Project Overview

This project is an **End-to-End Test Automation Framework** developed using **Playwright with TypeScript**.

The framework automates and validates the Amazon shopping workflow, including product search, product selection, cart validation, and checkout flow.

The project follows automation best practices such as **Page Object Model (POM), reusable components, proper locators, assertions, synchronization, and HTML reporting**.

---

## 🛠️ Tech Stack

| Technology    | Purpose                  |
| ------------- | ------------------------ |
| Playwright    | Web UI Automation        |
| TypeScript    | Programming Language     |
| Node.js       | Runtime Environment      |
| Git           | Version Control          |
| GitHub        | Source Code Repository   |
| HTML Reporter | Test Execution Reporting |

---

## 🧪 Test Scenarios

### Scenario 1 – Product Search

* Navigate to Amazon
* Enter **"Boat Speakers"** in the search box
* Verify search results
* Select a relevant product

### Scenario 2 – Product Details

* Open the selected product
* Verify product title
* Verify product information
* Validate product availability

### Scenario 3 – Add Product to Cart

* Add the product to the shopping cart
* Navigate to the cart
* Verify the product is added successfully
* Validate cart details

### Scenario 4 – Checkout Flow

* Proceed towards checkout
* Validate the checkout page
* Verify required checkout elements
* Stop before placing the final order

---

## 🏗️ Framework Structure

```text
Amazon-Playwright-Automation/
│
├── AmazonPlaywrightAutomation/
│   ├── tests/
│   ├── pages/
│   └── test-data/
│
├── test-results/
│
├── utils/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

### Framework Features

* Page Object Model (POM)
* Reusable page methods
* Reliable Playwright locators
* Auto-waiting and synchronization
* Assertions and validations
* Screenshot support
* Test result management
* HTML test reporting
* Configurable browser execution

---

## ▶️ How to Run

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the Project

```bash
cd Amazon-Playwright-Automation
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

### 5. Run Tests

```bash
npx playwright test
```

### 6. Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### 7. Run a Specific Test

```bash
npx playwright test <test-file-name>
```

---

## 📊 Reports

After test execution, Playwright generates test results and an HTML report.

To open the HTML report:

```bash
npx playwright show-report
```

The report provides:

* Test execution status
* Passed and failed tests
* Execution time
* Error details
* Screenshots and traces when configured

Test execution artifacts are stored in the:

```text
test-results/
```

directory.

---

## 🎯 Project Objective

The main objective of this project is to demonstrate practical knowledge of **Playwright automation, TypeScript, end-to-end testing, framework design, reusable components, assertions, synchronization, and test reporting**.

---

## 👨‍💻 Author

**Rishabh Yadav**

**Role:** Software Testing / QA Automation

**GitHub:** [Rishabh Yadav](https://github.com/y rishabh0210-svg)
