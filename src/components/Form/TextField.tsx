import { TextInput, TextInputProps, View } from "react-native";
import { AppText } from "../AppText";
import { Colors } from "@/constants";
import { styles } from "./Form.styles";

export interface TextFieldProps extends TextInputProps {
  suffix?: string;
}

export default function TextField({ suffix, style, ...rest }: TextFieldProps) {
  const input = (
    <TextInput
      placeholderTextColor={Colors.subtitle}
      {...rest}
      style={[
        styles.box,
        styles.input,
        suffix ? styles.grow : null,
        style,
      ]}
    />
  );

  if (!suffix) return input;

  return (
    <View style={styles.row}>
      {input}
      <View style={styles.suffix}>
        <AppText weight="semibold">{suffix}</AppText>
      </View>
    </View>
  );
}
