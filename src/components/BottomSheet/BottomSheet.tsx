import { ReactNode } from "react";
import {
  DimensionValue,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import {styles} from "./BottomSheet.styles";

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  maxHeight?: DimensionValue;
  closeLabel?: string;
  gap?: number;
  keyboardAvoiding?: boolean;
}

export default function BottomSheet({
  visible,
  onClose,
  children,
  maxHeight = "85%",
  closeLabel = "Close details",
  gap = 12,
  keyboardAvoiding = false,
}: BottomSheetProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.root}
        enabled={keyboardAvoiding}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel={closeLabel}
        />
        <View style={[styles.sheet, { maxHeight }]}>
          <View style={styles.handle} />
          <ScrollView
            contentContainerStyle={{ gap, paddingBottom: 12 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}


