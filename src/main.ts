import { getProducts } from "./services/apiService.js";
import { Product } from "./models/Product.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { NetworkError } from "./utils/errorHandler.js";

// Main function to fetch products and perform calculations
async function main() {
  try {
    const productArr = await getProducts();

    
    for (const productob of productArr) {

      const dummyProduct = new Product(
        productob.id,
        productob.title,
        productob.description,
        productob.category,
        productob.price,
        productob.discountPercentage,
      );

     
      dummyProduct.displayDetails();
      console.log(
        `Price after discount: $${dummyProduct.getPriceWithDiscount().toFixed(2)}`,
      );

     
      console.log(
        `Discounted amount is $ ${calculateDiscount(dummyProduct).toFixed(2)}`,
      );

      
      console.log(`Tax Amount is $ ${calculateTax(dummyProduct).toFixed(2)}`);
    }
  } catch (error) {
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