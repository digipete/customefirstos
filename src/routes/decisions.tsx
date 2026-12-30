import { createFileRoute } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { dataset } from "@/data/seed";

export const Route = createFileRoute("/decisions")({
  head: () => ({
    meta: [
      { title: "Decisions — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Illustrative technical and wider mission decisions, with evidence, ownership, trade-offs and review dates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Decisions — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Evidence-led technical decisions and wider delivery context.",
      },
    ],
  }),
  component: Decisions,
});

function Decisions() {
  const d = dataset.decisions;
  const latency = Math.round(
    d.reduce((t, x) => t + (Date.parse(x.decisionDate) - Date.parse(x.raisedDate)) / 86400000, 0) /
      d.length,
  );
  return (
    <Shell>
      <PageHeader
        eyebrow="Decision framework"
        title="Decisions"
        lede="Support informed technical decisions within delivery. Wider mission decisions remain context; a domain label does not establish technology ownership. Use GitHub templates to record new decisions in existing delivery records."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-sm text-muted-foreground">
          {d.length} recorded decisions · mean decision latency {latency} days ·{" "}
          {d.filter((x) => !x.outcome).length} awaiting review
        </p>
        <p className="mt-4 text-sm">
          <a
            href={`${"https://github.com/digipete/CFOS"}/blob/main/content/templates/decision-record.md`}
            className="underline"
            rel="noreferrer"
          >
            Use the decision record template on GitHub
          </a>{" "}
          · Reversibility and review triggers should be explicit in new records.
        </p>
        <ul className="mt-8 space-y-4">
          {d.map((x) => (
            <li key={x.id} className="rounded-lg border bg-card p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="accent">{x.domain} domain</Tag>
                <Tag>{x.outcome ? "Reviewed" : "Awaiting review"}</Tag>
                <span className="text-sm text-muted-foreground">
                  Raised {x.raisedDate} · decided {x.decisionDate} · review {x.reviewDate}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold">{x.question}</h2>
              <p className="mt-2 text-sm">
                Recorded owner:{" "}
                {dataset.people.find((person) => person.id === x.ownerId)?.name ?? x.ownerId} ·
                Technology decision authority: not separately recorded
              </p>
              <p className="mt-2 text-sm">
                <strong>Decision:</strong> {x.decision}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{x.context}</p>
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-medium">
                  Options, trade-offs and evidence
                </summary>
                <ul className="mt-2 list-disc pl-5">
                  {x.options.map((o) => (
                    <li key={o.option}>
                      <span className="font-medium">{o.option}</span> — {o.note}
                    </li>
                  ))}
                </ul>
                <p className="mt-2">Trade-offs accepted: {x.tradeOffs.join(" ")}</p>
                <p className="mt-2 text-muted-foreground">Evidence: {x.evidenceIds.join(", ")}</p>
                <p className="mt-2">Review outcome: {x.outcome ?? "Awaiting review"}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
