import { OpenAPI } from "@/client";

export function configureApi(apiKey: string) {
  const apiUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

  if (!apiUrl) {
    throw new Error("API_BASE_URL is not configured");
  }

  OpenAPI.BASE = apiUrl;

  OpenAPI.HEADERS = {
    "X-API-KEY": apiKey,
  };
}
