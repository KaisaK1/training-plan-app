import { z } from "zod";
import { ExerciseRequest } from "@/client";

export const exerciseSchema = z.object({
  name: z.string().trim().min(1).max(255),
  muscleGroup: z
    .string()
    .trim()
    .min(1, "Select at least one muscle group")
    .max(255),
  equipment: z.enum(ExerciseRequest.equipment),
  description: z.string(),
});

export type ExerciseFormData = z.infer<typeof exerciseSchema>;
