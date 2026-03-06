import { PRIMARY_CONCERNS, type IntakeErrors, type IntakeField, type IntakePayload } from "../types/intake";
import { US_STATES } from "../constants/states";

const STATE_CODES = new Set(US_STATES.map((state) => state.code));

function isDateValid(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed <= new Date() && parsed.getUTCFullYear() >= 1900;
}

export function validateField(field: IntakeField, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "fullName":
      if (trimmed.length < 2) return "Please enter your full name.";
      if (trimmed.length > 120) return "Full name must be 120 characters or less.";
      return undefined;
    case "dateOfBirth":
      return isDateValid(value) ? undefined : "Please enter a valid date of birth.";
    case "stateOfResidence":
      return STATE_CODES.has(value) ? undefined : "Please choose a valid state.";
    case "primaryConcern":
      return PRIMARY_CONCERNS.includes(value as (typeof PRIMARY_CONCERNS)[number])
        ? undefined
        : "Please select a concern.";
    case "tellUsMore":
      if (trimmed.length < 10) return "Please share at least 10 characters.";
      if (trimmed.length > 2000) return "Please keep your response under 2000 characters.";
      return undefined;
    default:
      return undefined;
  }
}

export function validatePayload(payload: IntakePayload): IntakeErrors {
  const fields: IntakeField[] = [
    "fullName",
    "dateOfBirth",
    "stateOfResidence",
    "primaryConcern",
    "tellUsMore"
  ];

  return fields.reduce<IntakeErrors>((acc, field) => {
    const message = validateField(field, payload[field]);
    if (message) acc[field] = message;
    return acc;
  }, {});
}
