import { useMemo, useState } from "react";
import { submitIntake, IntakeSubmissionError } from "../api/intakeApi";
import { validateField, validatePayload } from "../validation/intakeValidation";
import type { IntakeConfirmation, IntakeErrors, IntakeField, IntakePayload } from "../types/intake";

const STORAGE_KEY = "birches-intake-draft-v1";

const defaultPayload: IntakePayload = {
  fullName: "",
  dateOfBirth: "",
  stateOfResidence: "",
  primaryConcern: "gambling",
  tellUsMore: ""
};

function loadDraft(): IntakePayload {
  try {
    const fromStorage = localStorage.getItem(STORAGE_KEY);
    if (!fromStorage) return defaultPayload;
    const parsed = JSON.parse(fromStorage) as Partial<IntakePayload>;
    return {
      ...defaultPayload,
      ...parsed
    };
  } catch {
    return defaultPayload;
  }
}

export function useIntakeForm() {
  const [payload, setPayload] = useState<IntakePayload>(() => loadDraft());
  const [errors, setErrors] = useState<IntakeErrors>({});
  const [submitError, setSubmitError] = useState<string>();
  const [confirmation, setConfirmation] = useState<IntakeConfirmation>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const completedFields = useMemo(() => {
    const list: IntakeField[] = [
      "fullName",
      "dateOfBirth",
      "stateOfResidence",
      "primaryConcern",
      "tellUsMore"
    ];
    return list.filter((field) => payload[field].trim().length > 0).length;
  }, [payload]);

  const updateField = (field: IntakeField, value: string) => {
    setPayload((previous) => {
      const next = { ...previous, [field]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const validateSingleField = (field: IntakeField) => {
    const message = validateField(field, payload[field]);
    setErrors((previous) => ({
      ...previous,
      [field]: message
    }));
  };

  const handleSubmit = async (): Promise<boolean> => {
    setSubmitError(undefined);
    const validationErrors = validatePayload(payload);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitError("Please fix the highlighted fields and try again.");
      return false;
    }

    setIsSubmitting(true);

    try {
      const result = await submitIntake(payload);
      setConfirmation(result);
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      if (error instanceof IntakeSubmissionError) {
        setSubmitError(error.message);

        if (error.fieldErrors?.length) {
          const mapped: IntakeErrors = {};
          for (const item of error.fieldErrors) {
            const fieldName = item.field as IntakeField;
            mapped[fieldName] = item.message;
          }
          setErrors((previous) => ({ ...previous, ...mapped }));
        }
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setPayload(defaultPayload);
    setErrors({});
    setSubmitError(undefined);
    setConfirmation(undefined);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    payload,
    errors,
    submitError,
    confirmation,
    isSubmitting,
    completedFields,
    updateField,
    validateSingleField,
    handleSubmit,
    resetForm
  };
}
