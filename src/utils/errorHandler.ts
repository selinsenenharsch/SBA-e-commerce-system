export class ApiError extends Error {
  public statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export function handleError(error: unknown): void {
  if (error instanceof ApiError) {
    console.error(`[${error.name}] ${error.statusCode ?? ""}: ${error.message}`);
  } else if (error instanceof NetworkError) {
    console.error(`[${error.name}]: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`[Error]: ${error.message}`);
  } else {
    console.error("An unknown error occurred:", error);
  }
}