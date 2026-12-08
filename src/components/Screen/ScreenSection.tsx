import { ReactNode } from "react";
import { View } from "react-native";
import { AppText } from "../AppText";
import { styles } from "./Screen.styles";

interface ScreenSectionProps {
  title?: string;
  action?: ReactNode;
  gap?: number;
  children: ReactNode;
}

export default function ScreenSection({
  title,
  action,
  gap = 12,
  children,
}: ScreenSectionProps) {
  return (
    <View style={{ gap }}>
      {(title || action) && (
        <View style={styles.sectionHeader}>
          {title ? (
            <AppText
              variant="title"
              accessibilityRole="header"
              style={styles.title}
            >
              {title}
            </AppText>
          ) : null}
          {action}
        </View>
      )}
      {children}
    </View>
  );
}
