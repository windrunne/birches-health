import { randomUUID } from "node:crypto";
import type { IntakePayload, IntakeRecord } from "../domain/intake.js";
import { IntakeRepository } from "../repositories/intake.repository.js";

export interface IntakeConfirmation {
  confirmationId: string;
  receivedAt: string;
  message: string;
}

export class IntakeService {
  constructor(private readonly repository: IntakeRepository) {}

  async submit(payload: IntakePayload): Promise<IntakeConfirmation> {
    const record: IntakeRecord = {
      ...payload,
      id: randomUUID(),
      createdAt: new Date().toISOString()
    };

    await this.repository.add(record);

    return {
      confirmationId: record.id,
      receivedAt: record.createdAt,
      message: "Your intake request has been received."
    };
  }
}
