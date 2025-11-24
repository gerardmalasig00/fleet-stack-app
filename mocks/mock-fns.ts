import { TAPIResponse } from "@/types/types-api";

// To Simulate API call
export async function mockFetch<T>(
  data: T,
  delay = 500
): Promise<TAPIResponse<T>> {
  await new Promise((r) => setTimeout(r, delay)); // simulate delay

  return {
    message: "success",
    data: data,
    code: 200,
  };
}
