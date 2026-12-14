import { getProducts } from "./services/apiService.js";
import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { NetworkError } from "./utils/errorHandler.js";


// Main function to fetch products and perform calculations
async function main() {
  try {
    const productArr = await getProducts();
    // Loops through each product returned by the API.
    for (const productob of productArr) {
      // Creates a Product object using the API data.
      const dummyProduct = new Product(
        productob.id,
        productob.title,
        productob.description,
        productob.category,
        productob.price,
        productob.discountPercentage,
      );
      // Displays product details and price after discount.
      console.log(dummyProduct.displayDetails());
      console.log(dummyProduct.getPriceWithDiscount());
      // Calculates and displays the discount amount.
      console.log(
        `Discounted amount is $ ${calculateDiscount(dummyProduct).toFixed(2)}`,
      );
      // Calculates and displays the tax amount.
      console.log(`Tax Amount is $ ${calculateTax(dummyProduct).toFixed(2)}`);
    }
  } catch (error) {
    // Calculates and displays the tax amount.
    if (error instanceof NetworkError) {
      console.log("Network issue: ", error.message);
    } else if (error instanceof Error) {
      console.log("Error: ", error.message);
    } else {
      console.log("unknown Error");
    }
  }
}
main();