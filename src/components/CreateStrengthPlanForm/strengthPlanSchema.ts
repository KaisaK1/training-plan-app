import { z } from "zod";

export const getStrengthPlanSchema = () =>
  z.object({
    name: z.string().trim().min(1).max(255),
    exerciseRequests: z
      .array(
        z.object({
          externalId: z.string().optional(),
          name: z.string(),
          muscleGroup: z.string().optional(),
          exerciseExternalId: z.string().min(1),
          targetSets: z.number().int().min(1),
          targetReps: z.number().int().min(1),
          targetWeightKg: z.number().min(0).optional(),
          position: z.number().int().min(0),
        }),
      )
      .min(1, "Add at least one exercise"),
  });

export type StrengthPlanFormData = z.infer<
  ReturnType<typeof getStrengthPlanSchema>
>;

export type StrengthPlanExerciseFormData =
  StrengthPlanFormData["exerciseRequests"][number];
