import { useState } from "react";
import { LayoutChangeEvent, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

interface LineChartProps {
  values: (number | null)[];
  color: string;
  height: number;
}

export default function LineChart({ values, color, height }: LineChartProps) {
  const [width, setWidth] = useState(0);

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
    values.length <= 1 ? 0 : (i / (values.length - 1)) * width;

  const y = (v: number) => height - 8 - ((v - min) / range) * (height - 16);

  let d = "";
  let pen = false;
  let lastPoint: { x: number; y: number } | undefined;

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
    lastPoint = { x: px, y: py };
  }

  return (
    <View
      style={{ height: height }}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
    >
      {width > 0 && (
        <Svg width={width} height={height}>
          <Path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {lastPoint && (
            <Circle cx={lastPoint.x} cy={lastPoint.y} r={4} fill={color} />
          )}
        </Svg>
      )}
    </View>
  );
}
