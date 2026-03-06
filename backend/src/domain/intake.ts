export const PRIMARY_CONCERNS = ["gambling", "gaming", "other"] as const;

export type PrimaryConcern = (typeof PRIMARY_CONCERNS)[number];

export interface IntakePayload {
  fullName: string;
  dateOfBirth: string;
  stateOfResidence: string;
  primaryConcern: PrimaryConcern;
  tellUsMore: string;
}

export interface IntakeRecord extends IntakePayload {
  id: string;
  createdAt: string;
}
