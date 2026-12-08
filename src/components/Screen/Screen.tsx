import { ReactNode, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./Screen.styles";
import { AppText } from "../AppText";

type ScreenProps = {
  header?: ReactNode | string;
  children: ReactNode;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
};

export default function Screen({
  header,
  children,
  onRefresh,
  contentStyle,
}: ScreenProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      onRefresh?.();
    } finally {
      setRefreshing(false);
    }
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={[styles.content, contentStyle]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        automaticallyAdjustKeyboardInsets
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          ) : undefined
        }
      >
        {typeof header === "string" ? (
          <AppText variant="display">{header}</AppText>
        ) : header ? (
          <View style={styles.header}>{header}</View>
        ) : null}
        <View style={styles.sections}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
