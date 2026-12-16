import Body, { type ExtendedBodyPart } from "react-native-body-highlighter";
import { View } from "react-native";
import { Colors, MUSCLE_GROUPS } from "@/constants";
import { styles } from "./MuscleMap.styles";

interface MuscleMapProps {
  muscleGroupSets: Partial<Record<(typeof MUSCLE_GROUPS)[number], number>>;
}

const MUSCLE_MAP: Record<(typeof MUSCLE_GROUPS)[number], string[]> = {
  Chest: ["chest"],
  Back: ["upper-back", "lower-back", "trapezius"],
  Shoulders: ["deltoids"],
  Biceps: ["biceps"],
  Triceps: ["triceps"],
  Forearms: ["forearm"],
  Quadriceps: ["quadriceps"],
  Hamstrings: ["hamstring"],
  Glutes: ["gluteal"],
  Calves: ["calves"],
  Core: ["abs", "obliques"],
};

const NEUTRAL_PARTS = ["neck", "adductors", "knees", "tibialis"] as const;

const NEUTRAL_FILL = Colors.border;
const INTENSITY_COLORS = [
  Colors.intensity1,
  Colors.intensity2,
  Colors.intensity3,
  Colors.intensity4,
];

const NEUTRAL_DATA: ExtendedBodyPart[] = NEUTRAL_PARTS.map((slug) => ({
  slug: slug as ExtendedBodyPart["slug"],
  color: NEUTRAL_FILL,
}));

type Side = "front" | "back";
const SIDE_GROUPS: Record<Side, (typeof MUSCLE_GROUPS)[number][]> = {
  front: ["Chest", "Shoulders", "Biceps", "Forearms", "Quadriceps", "Core"],
  back: [
    "Back",
    "Shoulders",
    "Triceps",
    "Forearms",
    "Hamstrings",
    "Glutes",
    "Calves",
  ],
};

const getIntensity = (sets: number): number => {
  if (sets <= 0) return 0;
  if (sets <= 3) return 1;
  if (sets <= 6) return 2;
  if (sets <= 10) return 3;
  return 4;
};

export default function MuscleMap({ muscleGroupSets }: MuscleMapProps) {
  const muscleData: ExtendedBodyPart[] = Object.entries(MUSCLE_MAP).flatMap(
    ([group, slugs]) => {
      const sets = muscleGroupSets[group as keyof typeof muscleGroupSets] ?? 0;
      const intensity = getIntensity(sets);

      return slugs.map((slug) =>
        intensity === 0
          ? ({
              slug: slug as ExtendedBodyPart["slug"],
              color: NEUTRAL_FILL,
            } as ExtendedBodyPart)
          : ({
              slug: slug as ExtendedBodyPart["slug"],
              intensity,
            } as ExtendedBodyPart),
      );
    },
  );

  const trainedSides = (["front", "back"] as const).filter((side) =>
    SIDE_GROUPS[side].some((group) => (muscleGroupSets[group] ?? 0) > 0),
  );

  const visibleSides: Side[] =
    trainedSides.length > 0 ? trainedSides : ["front", "back"];

  const bodyData: ExtendedBodyPart[] = [...muscleData, ...NEUTRAL_DATA];

  return (
    <View style={styles.container}>
      {visibleSides.map((side) => (
        <View key={side} style={styles.body}>
          <Body
            data={bodyData}
            side={side}
            gender="male"
            scale={0.7}
            colors={INTENSITY_COLORS}
            defaultFill={NEUTRAL_FILL}
            border="none"
          />
        </View>
      ))}
    </View>
  );
}
