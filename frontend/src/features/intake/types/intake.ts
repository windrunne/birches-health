export const PRIMARY_CONCERNS = ["gambling", "gaming", "other"] as const;

export type PrimaryConcern = (typeof PRIMARY_CONCERNS)[number];

export interface IntakePayload {
  fullName: string;
  dateOfBirth: string;
  stateOfResidence: string;
  primaryConcern: PrimaryConcern;
  tellUsMore: string;
}

export interface IntakeConfirmation {
  confirmationId: string;
  receivedAt: string;
  message: string;
}

export type IntakeField = keyof IntakePayload;

export type IntakeErrors = Partial<Record<IntakeField, string>>;
