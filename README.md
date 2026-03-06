# Birches Health Intake App

Monorepo implementation of a patient intake workflow using **React + TypeScript** on the frontend and **Node.js + Express + TypeScript** on the backend.

## What is implemented

- Patient intake form fields:
  - Full name
  - Date of birth
  - State of residence
  - Primary concern (`gambling`, `gaming`, `other`)
  - Free text "tell us more"
- Frontend features:
  - Modular feature-based architecture
  - Field-level and full-form validation
  - Progress indicator (`x/5 fields completed`)
  - Character counter for free text
  - Draft autosave to `localStorage`
  - Loading, success, and error states
  - Confirmation details after successful submission
- Backend features:
  - Express API with secure defaults (`helmet`, CORS, body-size limit)
  - Strong request validation using `zod`
  - Structured validation error payloads
  - Persistent storage to local JSON file (for demo/dev)
  - Health endpoint for operational checks

## Folder architecture

```txt
.
|-- backend
|   |-- src
|   |   |-- app.ts
|   |   |-- server.ts
|   |   |-- domain/
|   |   |-- repositories/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- validation/
|   |-- data/ (generated at runtime)
|   `-- package.json
|-- frontend
|   |-- src
|   |   |-- features/intake
|   |   |   |-- api/
|   |   |   |-- components/
|   |   |   |-- constants/
|   |   |   |-- hooks/
|   |   |   `-- types/
|   |   |-- App.tsx
|   |   `-- index.css
|   `-- package.json
`-- package.json
```

## API contract

### `POST /api/intake`

Request body:

```json
{
  "fullName": "Jane Doe",
  "dateOfBirth": "1990-01-31",
  "stateOfResidence": "CA",
  "primaryConcern": "gaming",
  "tellUsMore": "I am looking for support and treatment options."
}
```

Success response (`201`):

```json
{
  "confirmationId": "uuid",
  "receivedAt": "2026-03-06T00:00:00.000Z",
  "message": "Your intake request has been received."
}
```

## Install, run, and test

### Prerequisites

- Node.js `20.19+` (recommended for Vite 7)
- npm `10+`

### Install

```bash
npm install
```

### Run locally

Run frontend + backend together:

```bash
npm run dev
```

Run each workspace separately (optional):

```bash
npm run dev:frontend
npm run dev:backend
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/api/health`

### Test / verify

This project currently includes build + lint verification but does not yet include automated unit/integration test suites.

Run validation commands:

```bash
# type-check + production builds for both workspaces
npm run build

# lint frontend code
npm run lint -w frontend
```

Manual API smoke test example:

```bash
curl -X POST http://localhost:4000/api/intake ^
  -H "Content-Type: application/json" ^
  -d "{\"fullName\":\"Jane Doe\",\"dateOfBirth\":\"1990-01-31\",\"stateOfResidence\":\"CA\",\"primaryConcern\":\"gaming\",\"tellUsMore\":\"Looking for structured support and treatment options.\"}"
```

Expected result: HTTP `201` plus `confirmationId`, `receivedAt`, and `message`.

## Technical decisions and justifications

- **Monorepo with npm workspaces**: keeps frontend and backend in one repository while preserving clear service boundaries; simplifies shared scripts and local development.
- **TypeScript across the stack**: improves maintainability and confidence through static types in UI, API contracts, and domain logic.
- **Feature-first frontend structure**: `features/intake/*` keeps component, hook, API client, validation, and types together for easier scaling and lower coupling.
- **Express + layered backend design**: route -> service -> repository separation keeps transport, business logic, and persistence concerns isolated and testable.
- **`zod` runtime validation on server**: enforces schema at trust boundary, returns predictable error shapes, and prevents invalid payloads from being stored.
- **JSON-file repository for demo scope**: chosen for simplicity and zero external dependencies; intentionally easy to replace with PostgreSQL in production.
- **Tailwind CSS for UI**: faster and more consistent styling via utility classes, avoids CSS drift, and scales well with componentized UI patterns.
- **Secure-by-default middleware (`helmet`, CORS, body-size limit)**: small baseline hardening now, with a clear path to stricter production controls.

## HIPAA-compliant production approach (short plan)

This demo stores intake data in a local JSON file for simplicity. In production with PHI, I would enforce:

- **Encrypted data lifecycle**: TLS 1.2+ in transit and AES-256 at rest, including encrypted backups and key rotation through a managed KMS.
- **Least-privilege access controls**: role-based access, strong auth (MFA for staff), strict service-to-service IAM policies, and audited break-glass access.
- **Audit logging + monitoring**: immutable access logs, anomaly detection, alerting on unusual access patterns, and formal log retention policies.
- **BAA + compliant infrastructure**: run only on HIPAA-eligible managed services with signed BAAs and documented shared-responsibility controls.
- **Data minimization + retention controls**: collect only required PHI, define retention windows, and implement secure deletion workflows.
- **Operational safeguards**: vulnerability management, regular pen tests, incident response playbooks, disaster recovery drills, and workforce HIPAA training.

## Additional scalable backend ideas

- Move persistence to PostgreSQL with migrations and transactional writes.
- Add idempotency keys to prevent duplicate submissions.
- Add asynchronous event pipeline (queue + worker) for downstream CRM/EHR integration.
- Add OpenAPI documentation and request tracing (correlation IDs).
- Add rate limiting, bot protection, and abuse detection.
- Add unit/integration tests and contract tests between frontend and backend.
