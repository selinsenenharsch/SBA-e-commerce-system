import { calculateDiscount } from '../utils/discountCalculator';

export class Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;

  constructor(
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    discountPercentage: number
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.category = category;
    this.price = price;
    this.discountPercentage = discountPercentage;
  }

  displayDetails(): void {
    console.log(
      `Product: ${this.title} | Category: ${this.category} | Price: $${this.price.toFixed(2)} | Discount: ${this.discountPercentage}%`
    );
    console.log(`Description: ${this.description}`);
  }

  getPriceWithDiscount(): number {
    const discountAmount = calculateDiscount(this);
    return this.price - discountAmount;
  }
}