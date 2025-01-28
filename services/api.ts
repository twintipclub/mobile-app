import AsyncStorage from "@react-native-async-storage/async-storage";
import { BACKEND_BASE_URL } from "@/constants/constants";

export async function api<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const storedToken = await AsyncStorage.getItem("token");
  const token = storedToken ? JSON.parse(storedToken) : "";

  const headers: HeadersInit = isFormData
    ? {
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      }
    : {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      };

  const response = await fetch(`${BACKEND_BASE_URL}${endpoint}`, {
    headers,
    ...options,
  });

  // Check for any HTTP errors
  if (!response.ok) {
    const errorBody = await response.json();
    console.log("errorBody", errorBody);
    throw new Error(errorBody.message || "An error occurred");
  }

  return response.json();
}
