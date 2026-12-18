import { ReactNode, useState } from "react";
import { LayoutChangeEvent, Pressable, View } from "react-native";

interface BarChartProps {
  values: (number | null)[];
  height?: number;
  minScale?: number;
  maxScale?: number;
  gap?: number;
  barRadius?: number;
  colors?: {
    default: string;
    medium?: string;
    high?: string;
  };
  thresholds?: {
    medium?: number;
    high?: number;
  };
  selectedIndex?: number | null;
  onBarPress?: (index: number, value: number) => void;
  onOutsidePress?: () => void;
  getBarColor?: (index: number, value: number) => string;
  getBarOpacity?: (index: number) => number;
  renderTooltip?: (index: number, value: number) => ReactNode;
  tooltipWidth?: number;
}

export default function BarChart({
  values,
  height = 90,
  minScale = 0,
  maxScale,
  gap = 3,
  barRadius = 2,
  colors,
  thresholds,
  selectedIndex,
  onBarPress,
  onOutsidePress,
  getBarColor,
  getBarOpacity,
  renderTooltip,
  tooltipWidth = 120,
}: BarChartProps) {
  const [width, setWidth] = useState(0);

  const validValues = values.filter((v): v is number => v != null);

  const max = maxScale ?? Math.max(1, ...validValues, minScale);
  const scale = max - minScale || 1;

  const slotWidth =
    width > 0 && values.length > 0
      ? (width - gap * (values.length - 1)) / values.length
      : 0;

  const tooltipLeft =
    selectedIndex != null && slotWidth > 0
      ? Math.min(
          Math.max(
            selectedIndex * (slotWidth + gap) +
              slotWidth / 2 -
              tooltipWidth / 2,
            0,
          ),
          Math.max(width - tooltipWidth, 0),
        )
      : 0;

  const getDefaultColor = (value: number) => {
    if (thresholds?.high != null && value >= thresholds.high) {
      return colors?.high ?? colors?.default ?? "#222222";
    }

    if (thresholds?.medium != null && value >= thresholds.medium) {
      return colors?.medium ?? colors?.default ?? "#888888";
    }

    return colors?.default ?? "#CCCCCC";
  };

  const selectedValue = selectedIndex != null ? values[selectedIndex] : null;

  return (
    <View style={{ position: "relative" }}>
      <Pressable
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}
        onPress={onOutsidePress}
      />

      {renderTooltip && (
        <View
          pointerEvents="none"
          style={{
            height: 44,
            width,
            position: "relative",
            zIndex: 1,
          }}
        >
          {selectedIndex != null && selectedValue != null && (
            <View
              style={{
                position: "absolute",
                left: tooltipLeft,
                width: tooltipWidth,
              }}
            >
              {renderTooltip(selectedIndex, selectedValue)}
            </View>
          )}
        </View>
      )}

      <View
        onLayout={(e: LayoutChangeEvent) =>
          setWidth(e.nativeEvent.layout.width)
        }
        style={{
          height,
          flexDirection: "row",
          alignItems: "flex-end",
          gap,
          position: "relative",
          zIndex: 1,
        }}
      >
        {values.map((value, index) => {
          if (value == null) {
            return (
              <View key={index} pointerEvents="none" style={{ flex: 1 }} />
            );
          }

          const normalized = Math.max(
            0,
            Math.min(1, (value - minScale) / scale),
          );

          const barHeight = Math.max(2, normalized * (height - 12));

          const selected = selectedIndex === index;

          const color = getBarColor
            ? getBarColor(index, value)
            : getDefaultColor(value);

          const opacity = getBarOpacity
            ? getBarOpacity(index)
            : selectedIndex != null && !selected
              ? 0.6
              : 1;

          return (
            <Pressable
              key={index}
              style={{
                flex: 1,
                height: "100%",
                justifyContent: "flex-end",
              }}
              onPress={() => onBarPress?.(index, value)}
              disabled={!onBarPress}
            >
              <View
                style={{
                  height: barHeight,
                  width: "100%",
                  borderRadius: barRadius,
                  backgroundColor: color,
                  opacity,
                }}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
