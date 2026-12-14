import { ApiError, NetworkError, handleError } from "../utils/errorHandler";

export interface ApiProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
}

// Fetching data from DummyJSON API using async/await

export async function getProducts(limit: number = 3): Promise<ApiProduct[]> {
  const url = `https://dummyjson.com/products?limit=${limit}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new ApiError("Failed to fetch products from API", response.status);
    }

    const data = await response.json();
    return data.products;
  } catch (error) {
    if (error instanceof ApiError) {
      handleError(error);
    } else {
      handleError(new NetworkError("Network error while connecting to DummyJSON"));
    }
    return [];
  }
}