import { ReactNode } from "react";
import { View } from "react-native";
import { styles } from "./Menu.styles";

interface MenuGroupProps {
  children: ReactNode;
}

export default function MenuGroup({ children }: MenuGroupProps) {
  return <View style={styles.group}>{children}</View>;
}
