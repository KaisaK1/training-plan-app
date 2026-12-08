import { useState } from "react";
import { Alert } from "react-native";

export function useAsyncAction<A extends unknown[]>(
  fn: (...args: A) => Promise<unknown>,
  {
    errorTitle = "Error",
    errorMessage = "Something went wrong. Please try again.",
  } = {},
) {
  const [loading, setLoading] = useState(false);
  const run = async (...args: A) => {
    if (loading) return;
    setLoading(true);
    try {
      await fn(...args);
    } catch (error) {
      console.error(error);
      Alert.alert(errorTitle, errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return { run, loading };
}
