type Product = {
  category: string;
  price: number;
};

// Function to handle tax calculations for products
export function calculateTax(product: Product): number {
  if (product.category.toLowerCase() === "groceries") {
    return (product.price * 3) / 100;
  }

  const taxAmount = (product.price * 4.75) / 100;
  return taxAmount;
}