import { ReactNode, useRef } from "react";
import { View } from "react-native";
import Swipeable, {
  SwipeableMethods,
  SwipeableProps,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Card, { CardProps } from "./Card";
import { styles } from "./Card.styles";
import { ButtonVariant, Button } from "../Button";

export interface SwipeAction {
  title: string;
  variant?: ButtonVariant;
  onPress: () => void;
}

interface SwipeableCardProps extends Pick<
  CardProps,
  "padding" | "direction" | "align"
> {
  actions: SwipeAction[];
  children: ReactNode;
  swipeableProps?: Omit<SwipeableProps, "renderRightActions" | "children">;
}

export default function SwipeableCard({
  actions,
  children,
  swipeableProps,
  ...cardProps
}: SwipeableCardProps) {
  const ref = useRef<SwipeableMethods>(null);

  const renderRightActions = () => (
    <View style={styles.actions}>
      {actions.map((action) => (
        <Button
          key={action.title}
          title={action.title}
          variant={action.variant ?? "secondary"}
          fullHeight
          onPress={() => {
            ref.current?.close();
            action.onPress();
          }}
        />
      ))}
    </View>
  );

  return (
    <Swipeable
      ref={ref}
      renderRightActions={renderRightActions}
      rightThreshold={40}
      overshootRight={false}
      {...swipeableProps}
    >
      <Card {...cardProps}>{children}</Card>
    </Swipeable>
  );
}
