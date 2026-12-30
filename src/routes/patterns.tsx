import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { patternEvidenceCheck } from "@/lib/enablement";
import { dataset } from "@/data/seed";

export const Route = createFileRoute("/patterns")({
  head: () => ({
    meta: [
      { title: "Patterns and capabilities — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Reusable approaches and technology capability opportunities, with evidence, context and limitations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Patterns and capabilities — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Candidate, Emerging, Proven and Retired patterns with the evidence behind them.",
      },
    ],
  }),
  component: Patterns,
});

function Patterns() {
  return (
    <Shell>
      <PageHeader
        eyebrow="Collective technology capability"
        title="Patterns and capabilities"
        lede="Discover previous approaches before creating something new. These examples retain wider delivery patterns; technical categories and reusable components have not been separately recorded. Promotion requires independent evidence and human review."
      />
      <div className="mx-auto max-w-7xl px-6 pt-8 text-sm">
        <Link
          to="/how-we-work/$"
          params={{ _splat: "patterns/pattern-library" }}
          className="underline"
        >
          How pattern maturity and reusable capabilities work
        </Link>
        <p className="mt-3 text-muted-foreground">
          Explore architecture, engineering, integration, enablement and governance approaches. No
          speculative components or capability records have been added to populate this library.
        </p>
      </div>
      <ul className="mx-auto grid max-w-7xl gap-4 px-6 py-10 md:grid-cols-2">
        {dataset.patterns.map((p) => (
          <li key={p.id} className="rounded-lg border bg-card p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Tag
                tone={
                  p.status === "Proven"
                    ? "positive"
                    : p.status === "Emerging"
                      ? "accent"
                      : "neutral"
                }
              >
                {p.status} · illustrative status
              </Tag>
              <Tag>
                {p.missionsObserved.length === 1
                  ? "Observed in 1 mission"
                  : `Evidence from ${p.missionsObserved.length} missions`}
              </Tag>
            </div>
            <h2 className="mt-3 text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Technical category: not yet recorded · Confidence {p.confidence}%
            </p>
            <p className="mt-2 text-sm">
              {patternEvidenceCheck(p).meetsMinimum
                ? "Recorded counts meet the maturity minimum; independent support, fit and limitations still require human review."
                : "The illustrative status does not meet the recorded mission/evidence minimum; review before promotion."}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Context:</span> {p.context}
            </p>
            <p className="mt-2 text-sm">{p.approach}</p>
            <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground">
              {p.lessons.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm">
              <strong>Supporting evidence:</strong>{" "}
              {p.evidenceIds.length
                ? p.evidenceIds
                    .map(
                      (id) =>
                        dataset.evidence.find((evidence) => evidence.id === id)?.description ?? id,
                    )
                    .join(" · ")
                : "Not yet recorded"}
            </p>
            <p className="mt-2 text-sm">
              <strong>Outcomes:</strong> {p.outcomes}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Limitations and reuse conditions: interpret the context and lessons above; dedicated
              capability ownership and maintenance are not yet recorded.
            </p>
            <p className="mt-3 text-sm">
              Applied in:{" "}
              {p.missionsObserved.map((id) => {
                const m = dataset.missions.find((x) => x.id === id)!;
                return (
                  <Link
                    key={id}
                    to="/missions/$slug"
                    params={{ slug: m.slug }}
                    className="mr-2 underline"
                  >
                    {m.name}
                  </Link>
                );
              })}
            </p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
