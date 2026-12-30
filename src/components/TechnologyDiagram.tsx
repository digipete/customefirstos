import { useId } from "react";
import { getDocById } from "@/lib/content";

// The diagram content is read from canonical Markdown, never a second guidance store.
export function TechnologyDiagram({ kind }: { kind: "models" | "loop" }) {
  const id = useId();
  const doc = getDocById(kind === "models" ? "cf-delivery-archetypes" : "cf-technology-learning");
  if (!doc) return null;
  if (kind === "loop") {
    const steps = [...doc.body.matchAll(/^\d+\. (.+)$/gm)].map((match) => match[1]);
    return (
      <figure className="my-8 rounded-xl border bg-surface p-6" aria-labelledby={id}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="rounded-lg border bg-card p-4">
              <span className="font-mono text-xs text-muted-foreground">{index + 1} →</span>
              <p className="mt-2 text-sm font-medium">{step}</p>
            </li>
          ))}
          <li className="rounded-lg bg-primary p-4 text-primary-foreground">
            <span aria-hidden="true" className="text-2xl">
              ↺
            </span>
            <p className="mt-2 text-sm font-semibold">Learning feeds back into CustomerFirst OS</p>
          </li>
        </ol>
        <figcaption id={id} className="mt-5 text-sm text-muted-foreground">
          Delivery experience improves the shared OS foundation for the next engagement.
        </figcaption>
      </figure>
    );
  }
  const sections = [
    ...doc.body.matchAll(
      /^## (Forward deployed|Product enablement|Product incubation)\n\n([^]*?)(?=\n## |$)/gm,
    ),
  ];
  const foundation = [...doc.body.matchAll(/^- (.+)$/gm)].map((match) => match[1]);
  return (
    <figure className="my-8 rounded-xl border bg-surface p-6" aria-labelledby={id}>
      <div className="grid gap-4 lg:grid-cols-3">
        {sections.map((match) => (
          <div key={match[1]} className="min-w-0 rounded-lg border bg-card p-5">
            <h3 className="text-xl font-semibold">{match[1]}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{match[2]?.trim()}</p>
            <p aria-hidden="true" className="mt-4 text-center text-2xl text-primary">
              ↕
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-primary p-6 text-primary-foreground">
        <p className="text-lg font-semibold">One shared CustomerFirst OS foundation</p>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {foundation.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <figcaption id={id} className="mt-5 text-sm font-medium">
        {doc.body.split("\n").find((line) => line.startsWith("The delivery models describe"))}
      </figcaption>
    </figure>
  );
}
