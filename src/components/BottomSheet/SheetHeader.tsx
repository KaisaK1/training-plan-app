import { View } from "react-native";
import { AppText } from "../AppText";
import { IconButton } from "../Button";
import { ReactNode } from "react";

interface SheetHeaderProps {
  title?: string;
  subtitle?: string;
  eyebrow?: ReactNode;
  onClose: () => void;
}

export default function SheetHeader({
  title,
  subtitle,
  eyebrow,
  onClose,
}: SheetHeaderProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
      <View style={{ flex: 1, gap: 4 }}>
        {eyebrow}
        {title ? (
          <AppText variant="display" size="xl">
            {title}
          </AppText>
        ) : null}
        {subtitle ? <AppText variant="caption">{subtitle}</AppText> : null}
      </View>
      <IconButton
        icon="close"
        variant="filled"
        iconSize={20}
        accessibilityLabel="Close"
        onPress={onClose}
      />
    </View>
  );
}
