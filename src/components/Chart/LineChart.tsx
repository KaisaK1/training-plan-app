import { Fragment, ReactNode, useState } from "react";
import { LayoutChangeEvent, View, Text, Pressable } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { styles } from "./Chart.styles";
import { Colors } from "@/constants";

interface LineChartProps {
  values: (number | null)[];
  color: string;
  height: number;
  selectedIndex?: number | null;
  onPointPress?: (index: number | null) => void;
  tooltipWidth?: number;
  renderTooltip?: (index: number, value: number) => ReactNode;
}

export default function LineChart({
  values,
  color,
  height,
  selectedIndex,
  onPointPress,
  tooltipWidth = 100,
  renderTooltip,
}: LineChartProps) {
  const [width, setWidth] = useState(0);
  const [internalSelected, setInternalSelected] = useState<number | null>(null);

  const isControlled = selectedIndex !== undefined;

  const selected = isControlled ? selectedIndex : internalSelected;

  function setSelected(index: number | null) {
    if (isControlled) {
      onPointPress?.(index);
    } else {
      setInternalSelected(index);
      onPointPress?.(index);
    }
  }

  function handlePointPress(index: number) {
    setSelected(selected === index ? null : index);
  }

  function paddedRange(values: (number | null)[]) {
    const nums = values.filter((v): v is number => v != null);

    if (nums.length === 0) {
      return { min: 0, max: 1 };
    }

    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const pad = Math.max(1, (max - min) * 0.15);

    return {
      min: min - pad,
      max: max + pad,
    };
  }

  const { min, max } = paddedRange(values);
  const range = max - min || 1;

  const x = (i: number) =>
    values.length <= 1 ? width / 2 : (i / (values.length - 1)) * width;

  const y = (v: number) => height - 8 - ((v - min) / range) * (height - 16);

  let d = "";
  let pen = false;

  for (let i = 0; i < values.length; i++) {
    const v = values[i];

    if (v == null) {
      pen = false;
      continue;
    }

    const px = x(i);
    const py = y(v);

    d += `${pen ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)} `;
    pen = true;
  }

  const selectedValue = selected != null ? values[selected] : null;

  const tooltipLeft =
    selected != null
      ? Math.max(
          0,
          Math.min(x(selected) - tooltipWidth / 2, width - tooltipWidth),
        )
      : 0;

  const tooltipTop =
    selectedValue != null ? Math.max(0, y(selectedValue) - 55) : 0;

  return (
    <Pressable
      style={{ height, position: "relative" }}
      onPress={() => setSelected(null)}
    >
      <View
        style={{ flex: 1 }}
        onLayout={(e: LayoutChangeEvent) =>
          setWidth(e.nativeEvent.layout.width)
        }
      >
        {width > 0 && (
          <>
            <Svg width={width} height={height}>
              <Path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {values.map((v, i) => {
                if (v == null) return null;

                const isSelected = selected === i;

                return (
                  <Fragment key={i}>
                    <Circle
                      cx={x(i)}
                      cy={y(v)}
                      r={isSelected ? 6 : 3}
                      fill={color}
                      stroke={isSelected ? Colors.white : color}
                      strokeWidth={isSelected ? 2 : 0}
                      pointerEvents="none"
                    />

                    <Circle
                      cx={x(i)}
                      cy={y(v)}
                      r={16}
                      fill="transparent"
                      onPress={() => handlePointPress(i)}
                    />
                  </Fragment>
                );
              })}
            </Svg>

            {selectedValue != null && selected != null && (
              <View
                pointerEvents="none"
                style={[
                  styles.tooltip,
                  {
                    left: tooltipLeft,
                    top: tooltipTop,
                    width: tooltipWidth,
                  },
                ]}
              >
                {renderTooltip ? (
                  renderTooltip(selected, selectedValue)
                ) : (
                  <Text style={styles.tooltipText}>{selectedValue}</Text>
                )}
              </View>
            )}
          </>
        )}
      </View>
    </Pressable>
  );
}
