# E-Commerce Product Management System

A modular TypeScript application that fetches real time product data from the [DummyJSON Products API](https://dummyjson.com/docs/products), models products using Object-Oriented Programming (OOP), and calculates category-specific taxes and discounts.

## Project Structure

```text
SBA-e-commerce-system/
├── src/
│   ├── models/
│   │   └── Product.ts
│   ├── services/
│   │   └── apiService.ts
│   ├── utils/
│   │   ├── discountCalculator.ts
│   │   ├── errorHandler.ts
│   │   └── taxCalculator.ts
│   └── main.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Reflection

To build this E-Commerce Product Management System, I structured the codebase around modular separation of concerns, static type safety, and Object-Oriented Programming (OOP) principles. Using TypeScript interfaces and explicit type annotations across all modules allowed me to model the exact shape of the DummyJSON API response and prevent type mismatches before runtime. I encapsulated product properties (id, title, description, category, price, and discountPercentage) and behaviors (displayDetails() and getPriceWithDiscount()) inside a Product class, keeping product data coupled with its logic while delegating reusable calculations to standalone discountCalculator and taxCalculator utility modules.

During development, I encountered several practical challenges that deepened my understanding of TypeScript and API integration. Initially, strict compiler settings in tsconfig.json specifically verbatimModuleSyntax and exactOptionalPropertyTypes triggered compilation errors when exporting classes and using optional statusCode?: number properties. Reviewing the compiler diagnostics helped me adjust tsconfig.json appropriately for a CommonJS setup. Another key challenge was noticing during API research that DummyJSON wraps its product array inside a { products: [...] } response object and provides discountPercentage as a whole number rather than a decimal, which required careful data extraction and percentage math verification.

For asynchronous operations and error management, I used async/await with the Fetch API inside apiService.ts to keep network requests clean and non blocking. Because fetch() does not automatically reject on HTTP error statuses like 404 or 500, I added an explicit !response.ok check that throws a custom ApiError containing the HTTP status code, alongside a custom NetworkError class for connection failures. Centralizing error inspection in a handleError helper using instanceof type guards ensured that both network and API issues are caught and logged gracefully without crashing the application.
