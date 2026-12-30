import { createFileRoute } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { dataset } from "@/data/seed";
import { gbp } from "@/lib/portfolio";

export const Route = createFileRoute("/experiments")({
  head: () => ({
    meta: [
      { title: "Experiments — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Technology helps multidisciplinary teams reduce uncertainty through safe experiments and evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Experiments — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Illustrative experiments, technical contribution and delivery-team context.",
      },
    ],
  }),
  component: Experiments,
});

function Experiments() {
  const xs = dataset.experiments;
  const done = xs.filter((x) => x.result);
  const spend = done.reduce((t, x) => t + x.cost, 0);
  const learning = done.reduce((t, x) => t + x.learningScore, 0);
  return (
    <Shell>
      <PageHeader
        eyebrow="Test and learn"
        title="Experiments"
        lede="Technology enables tests of feasibility, integration, data access, security, privacy, performance, AI and sustainability. Not every experiment is technology-owned; these example records retain their wider mission context."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-sm text-muted-foreground">
          {done.length} completed · {xs.length - done.length} running · {gbp(spend)} invested ·{" "}
          {gbp(Math.round(spend / learning))} per point of learning
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Costs and learning scores cover the illustrative experiment, not specifically technical
          uncertainty reduction. Disproved hypotheses and decisions not to proceed remain valuable
          learning.
        </p>
        <ul className="mt-8 divide-y rounded-lg border bg-card">
          {xs.map((x) => {
            const mission = dataset.missions.find((m) => m.id === x.missionId)!;
            return (
              <li key={x.id} className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag
                    tone={x.result === "Disproved" ? "positive" : x.result ? "accent" : "caution"}
                  >
                    {x.result ?? "Running"}
                  </Tag>
                  <span className="text-sm text-muted-foreground">
                    {mission.name} · {x.method} · {gbp(x.cost)} · learning {x.learningScore}/5
                  </span>
                </div>
                <p className="mt-2 font-medium">{x.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Technology contribution or dependency: not separately recorded · Recorded owner:{" "}
                  {dataset.people.find((person) => person.id === x.ownerId)?.name ?? x.ownerId}
                </p>
                <p className="text-sm text-muted-foreground">
                  {x.description}
                  {x.recommendation ? ` Recommendation: ${x.recommendation}.` : ""}
                </p>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer font-medium">
                    Hypothesis, criteria and confidence
                  </summary>
                  <p className="mt-2">
                    Hypothesis:{" "}
                    {dataset.hypotheses.find((hypothesis) => hypothesis.id === x.hypothesisId)
                      ?.statement ?? x.hypothesisId}
                  </p>
                  <p className="mt-2">Success criteria: {x.successCriteria}</p>
                  <p className="mt-2">
                    Confidence {x.confidence}% · {x.startDate} to {x.endDate ?? "Ongoing"}
                  </p>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </Shell>
  );
}
