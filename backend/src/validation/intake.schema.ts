import { z } from "zod";
import { PRIMARY_CONCERNS } from "../domain/intake.js";
import { US_STATE_CODES } from "../domain/states.js";

const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date of birth must be YYYY-MM-DD")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.getTime());
  }, "Date of birth is invalid")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return parsed <= new Date();
  }, "Date of birth cannot be in the future")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return parsed.getUTCFullYear() >= 1900;
  }, "Date of birth is out of range");

export const intakePayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name must be 120 characters or less"),
  dateOfBirth: dateStringSchema,
  stateOfResidence: z.enum(US_STATE_CODES, {
    message: "State of residence must be a valid US state code"
  }),
  primaryConcern: z.enum(PRIMARY_CONCERNS, {
    message: "Primary concern must be gambling, gaming, or other"
  }),
  tellUsMore: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters")
    .max(2000, "Please keep details under 2000 characters")
});

export type IntakePayloadSchema = z.infer<typeof intakePayloadSchema>;
