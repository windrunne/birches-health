import { Router } from "express";
import { ZodError } from "zod";
import { intakePayloadSchema } from "../validation/intake.schema.js";
import { IntakeRepository } from "../repositories/intake.repository.js";
import { IntakeService } from "../services/intake.service.js";

const repository = new IntakeRepository();
const service = new IntakeService(repository);

export const intakeRouter = Router();

intakeRouter.post("/", async (request, response) => {
  try {
    const validated = intakePayloadSchema.parse(request.body);
    const confirmation = await service.submit(validated);
    response.status(201).json(confirmation);
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        message: "Validation failed.",
        errors: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
      return;
    }

    response.status(500).json({
      message: "Unable to process intake at this time."
    });
  }
});
