import { IntakeForm } from "./features/intake/components/IntakeForm";

function App() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <section className="mb-5">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-teal-700">
          Birches Health
        </p>
        <h1 className="text-3xl font-bold text-slate-900">Patient Intake Form</h1>
        <p className="mt-2 text-slate-600">
          Tell us what support you need. We will route your request to the right
          clinical team and follow up quickly.
        </p>
      </section>

      <IntakeForm />
    </main>
  );
}

export default App;
