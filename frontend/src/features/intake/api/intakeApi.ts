import type { IntakeConfirmation, IntakePayload } from "../types/intake";

interface ValidationErrorItem {
  field: string;
  message: string;
}

interface IntakeApiError {
  message: string;
  errors?: ValidationErrorItem[];
}

export class IntakeSubmissionError extends Error {
  public readonly fieldErrors?: ValidationErrorItem[];

  constructor(
    message: string,
    fieldErrors?: ValidationErrorItem[]
  ) {
    super(message);
    this.fieldErrors = fieldErrors;
  }
}

export async function submitIntake(payload: IntakePayload): Promise<IntakeConfirmation> {
  const response = await fetch("/api/intake", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as IntakeApiError | null;
    throw new IntakeSubmissionError(
      errorBody?.message ?? "Unable to submit intake form.",
      errorBody?.errors
    );
  }

  return (await response.json()) as IntakeConfirmation;
}
