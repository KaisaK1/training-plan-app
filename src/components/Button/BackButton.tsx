import { useRouter } from "expo-router";
import IconButton from "./IconButton";

export default function BackButton() {
  const router = useRouter();
  return (
    <IconButton
      icon="arrow-back"
      accessibilityLabel="Go back"
      onPress={() => router.back()}
    />
  );
}
