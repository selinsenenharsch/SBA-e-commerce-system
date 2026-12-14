A short description of the E-commerce Product Management System and how to run it (npm install, npx tsc, node dist/main.js)

A ## Reflection section 

How you implemented TypeScript features and OOP principles.

Challenges you encountered and how you overcame them.

How you handled asynchronous operations and error management.

utils/errorHandler.ts: Custom ApiError class + error formatting helper.

utils/discountCalculator.ts & taxCalculator.ts: Pure functions returning dollar amounts (price * (discountPercentage / 100) and 3% for "groceries" vs 4.75% default).

models/Product.ts: Product class matching DummyJSON's schema, using calculateDiscount() inside getPriceWithDiscount().

services/apiService.ts: async/await functions (fetchProducts, fetchProductById, or fetchProductsByCategory) with try/catch and !response.ok checks.

main.ts: Fetch data, instantiate Product objects, calculate taxes, and display formatted output in the console.