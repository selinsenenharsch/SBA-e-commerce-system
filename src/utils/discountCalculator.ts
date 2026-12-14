// Function to handle discount calculations for products

export function calculateDiscount(product: {
  price: number;
  discountPercentage: number;
}): number {
  if (product.discountPercentage <= 0) {
    return 0;
  }

  const discountedAmount = (product.price * product.discountPercentage) / 100;
  return discountedAmount;
}