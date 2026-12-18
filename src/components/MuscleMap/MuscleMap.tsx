import Body, { type ExtendedBodyPart } from "react-native-body-highlighter";
import { View } from "react-native";
import { Colors, MUSCLES, Side } from "@/constants";
import { styles } from "./MuscleMap.styles";

interface MuscleMapProps {
  muscleGroupSets: Partial<Record<keyof typeof MUSCLES, number>>;
}

const SIDES: Side[] = ["front", "back"];
const INTENSITY_COLORS = [
  Colors.intensity1,
  Colors.intensity2,
  Colors.intensity3,
  Colors.intensity4,
];
const INTENSITY_THRESHOLDS = [0, 3, 6, 10];
const STATIC_SLUGS: ExtendedBodyPart["slug"][] = [
  "knees",
  "neck",
  "hands",
  "feet",
  "ankles",
];
const NEUTRAL_SLUGS = [
  ...new Set([
    ...Object.values(MUSCLES).flatMap((m) => (m.slug ? [m.slug] : [])),
    ...STATIC_SLUGS,
  ]),
];

const getIntensity = (sets: number) =>
  INTENSITY_THRESHOLDS.filter((t) => sets > t).length;

export default function MuscleMap({ muscleGroupSets }: MuscleMapProps) {
  const setsBySlug = new Map<ExtendedBodyPart["slug"], number>();
  const trainedSides = new Set<Side>();

  for (const [group, sets] of Object.entries(muscleGroupSets) as [
    keyof typeof MUSCLES,
    number,
  ][]) {
    if (sets <= 0) continue;
    const { slug, sides } = MUSCLES[group];
    if (!slug) continue;

    setsBySlug.set(slug, (setsBySlug.get(slug) ?? 0) + sets);
    sides.forEach((s) => trainedSides.add(s));
  }

  const neutralData: ExtendedBodyPart[] = NEUTRAL_SLUGS.filter(
    (slug) => !setsBySlug.has(slug),
  ).map((slug) => ({ slug, color: Colors.border }));

  const trainedData: ExtendedBodyPart[] = [...setsBySlug].map(
    ([slug, sets]) => ({ slug, intensity: getIntensity(sets) }),
  );

  const data = [...neutralData, ...trainedData];

  const visibleSides = trainedSides.size
    ? SIDES.filter((s) => trainedSides.has(s))
    : SIDES;

  return (
    <View style={styles.container}>
      {visibleSides.map((side) => (
        <View key={side} style={styles.body}>
          <Body
            data={data}
            side={side}
            gender="male"
            scale={0.7}
            colors={INTENSITY_COLORS}
            defaultFill={Colors.border}
            border="none"
          />
        </View>
      ))}
    </View>
  );
}
