import { configureApi } from "@/api/configureApi";

export async function initializeApi() {
  const apiKey = process.env.EXPO_PUBLIC_API_KEY;

  if (!apiKey) {
    throw new Error("API key is not configured");
  }

  configureApi(apiKey);
}
