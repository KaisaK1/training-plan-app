import { z } from "zod";
import { startOfToday } from "@/utils";
import { RaceResponse } from "@/client";

export function getRaceSchema() {
  return z.object({
    name: z.string().min(1).max(255),
    date: z
      .date()
      .refine((date) => date >= startOfToday(), "Date must be in the future"),
    sport: z.enum(RaceResponse.type),
    distance: z.number().positive(),
    priority: z.enum(RaceResponse.priority),
    goalTime: z
      .object({
        hours: z.string().regex(/^\d*$/, "Numbers only"),
        minutes: z.string().regex(/^\d*$/, "Numbers only"),
        seconds: z.string().regex(/^\d*$/, "Numbers only"),
      })
      .optional(),
    adaptPlan: z.boolean(),
  });
}

export type RaceFormData = z.infer<ReturnType<typeof getRaceSchema>>;
