import type { FormEvent } from "react";
import { US_STATES } from "../constants/states";
import { useIntakeForm } from "../hooks/useIntakeForm";
import { PRIMARY_CONCERNS, type IntakeField } from "../types/intake";

const concernLabel: Record<(typeof PRIMARY_CONCERNS)[number], string> = {
  gambling: "Gambling",
  gaming: "Gaming",
  other: "Other"
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm font-medium text-red-700">{message}</p>;
}

function FieldLabel({ label, required }: { label: string; required: boolean }) {
  return (
    <span className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-900">
      {label}
      {required ? (
        <span
          className="inline-flex items-center py-0.5 text-xs font-semibold text-red-700"
          aria-label="Required field"
          title="Required"
        >
          *
        </span>
      ) : (
        <span className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          Optional
        </span>
      )}
    </span>
  );
}

export function IntakeForm() {
  const {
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
  } = useIntakeForm();

  const onBlur = (field: IntakeField) => () => validateSingleField(field);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await handleSubmit();
  };

  if (confirmation) {
    return (
      <section
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        aria-live="polite"
      >
        <h2 className="text-xl font-semibold text-slate-900">Submission received</h2>
        <p className="mt-2 text-slate-700">{confirmation.message}</p>
        <p className="mt-2 text-sm text-slate-700">
          Confirmation ID:{" "}
          <code className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5">
            {confirmation.confirmationId}
          </code>
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Received at: {new Date(confirmation.receivedAt).toLocaleString()}
        </p>
        <button
          type="button"
          className="mt-5 rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800"
          onClick={resetForm}
        >
          Submit another intake
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold text-slate-900">Share your details</h2>
        <p className="text-sm text-slate-600">{completedFields}/5 fields completed</p>
      </div>

      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        <label className="grid gap-1">
          <FieldLabel label="Full name" required />
          <input
            type="text"
            value={payload.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            onBlur={onBlur("fullName")}
            autoComplete="name"
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          <FieldError message={errors.fullName} />
        </label>

        <label className="grid gap-1">
          <FieldLabel label="Date of birth" required />
          <input
            type="date"
            value={payload.dateOfBirth}
            onChange={(event) => updateField("dateOfBirth", event.target.value)}
            onBlur={onBlur("dateOfBirth")}
            max={new Date().toISOString().slice(0, 10)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          <FieldError message={errors.dateOfBirth} />
        </label>

        <label className="grid gap-1">
          <FieldLabel label="State of residence" required />
          <select
            value={payload.stateOfResidence}
            onChange={(event) => updateField("stateOfResidence", event.target.value)}
            onBlur={onBlur("stateOfResidence")}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Select a state</option>
            {US_STATES.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.stateOfResidence} />
        </label>

        <label className="grid gap-1">
          <FieldLabel label="Primary concern" required />
          <select
            value={payload.primaryConcern}
            onChange={(event) => updateField("primaryConcern", event.target.value)}
            onBlur={onBlur("primaryConcern")}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            {PRIMARY_CONCERNS.map((concern) => (
              <option key={concern} value={concern}>
                {concernLabel[concern]}
              </option>
            ))}
          </select>
          <FieldError message={errors.primaryConcern} />
        </label>

        <label className="grid gap-1">
          <FieldLabel label="Tell us more" required />
          <textarea
            value={payload.tellUsMore}
            onChange={(event) => updateField("tellUsMore", event.target.value)}
            onBlur={onBlur("tellUsMore")}
            rows={5}
            maxLength={2000}
            placeholder="Share what support you are looking for."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          <div className="flex items-center justify-between gap-2">
            <FieldError message={errors.tellUsMore} />
            <span className="text-xs text-slate-500">{payload.tellUsMore.length}/2000</span>
          </div>
        </label>

        {submitError ? <p className="font-semibold text-red-700">{submitError}</p> : null}

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit intake"}
          </button>
          <button
            type="button"
            className="rounded-lg bg-slate-200 px-4 py-2 font-semibold text-slate-800 hover:bg-slate-300"
            onClick={resetForm}
          >
            Clear form
          </button>
        </div>
      </form>
    </section>
  );
}
