import { Alert } from "react-native";

export const confirmDestructive = ({
  title,
  message,
  confirmText = "Remove",
  cancelText = "Cancel",
  destructive = true,
  onConfirm,
}: {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
  onConfirm: () => void;
}) =>
  Alert.alert(title, message, [
    { text: cancelText, style: "cancel" },
    {
      text: confirmText,
      style: destructive ? "destructive" : "default",
      onPress: onConfirm,
    },
  ]);

export const withErrorAlert =
  <A extends unknown[]>(
    fn: (...args: A) => Promise<unknown>,
    title = "Error",
    message = "Something went wrong. Please try again.",
  ) =>
  async (...args: A) => {
    try {
      await fn(...args);
    } catch (error) {
      console.error(error);
      Alert.alert(title, message);
    }
  };
