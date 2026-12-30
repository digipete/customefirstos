import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { engagementContext, technicalDomainDecisions } from "@/lib/enablement";
import { dataset } from "@/data/seed";
import { gbp, portfolioSummary, investment, valueTotals } from "@/lib/portfolio";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Technology portfolio — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Technology enablement across illustrative engagements, with wider mission economics retained as context.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Technology portfolio — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Engagement context, capability reuse and technical decision domains.",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const s = portfolioSummary();
  return (
    <Shell>
      <PageHeader
        eyebrow="Technology leadership"
        title="Technology portfolio"
        lede="Understand where technology can support delivery, remove constraints and build reusable capability. Mission health, costs and value remain wider delivery context, not technology-attributed performance."
      />
      <div className="mx-auto max-w-7xl space-y-14 px-6 py-12">
        <section>
          <h2 className="text-2xl font-semibold">Technology enablement across engagements</h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            <Stat
              label="Engagement archetypes recorded"
              value={`${dataset.missions.filter((mission) => engagementContext(mission).archetype).length} of ${dataset.missions.length}`}
              note="No archetypes inferred from mission names"
            />
            <Stat
              label="Decisions in technical domains"
              value={String(technicalDomainDecisions(dataset.decisions).length)}
              note="Architecture, Technology, Data and AI domains; not inferred ownership"
            />
            <Stat
              label="Technology investment and value"
              value="Not attributed"
              note="Whole-mission figures are not technology performance"
            />
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">
            Use recorded dependencies, decision evidence and operational readiness to find support
            needs. The examples do not separately attribute technical constraints or experiment
            costs.
          </p>
          <div className="mt-4 flex flex-wrap gap-6 text-sm">
            <Link to="/missions" className="underline">
              Explore engagements
            </Link>
            <Link to="/patterns" className="underline">
              Discover patterns and capabilities
            </Link>
            <Link to="/analytics" className="underline">
              Review enablement analytics and context
            </Link>
          </div>
        </section>
        <details className="rounded-xl border bg-surface p-6">
          <summary className="cursor-pointer text-xl font-semibold">
            Wider mission economics and delivery context — fictional demonstration
          </summary>
          <p className="mt-4 text-sm text-muted-foreground">
            These preserved financial figures describe entire example missions. They are not genuine
            CustomerFirst performance, technology investment or technology value. CustomerFirst
            outcome reporting remains a separate concern.
          </p>
          <div className="mt-8 space-y-14">
            <section>
              <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <Stat
                  label="Active missions"
                  value={String(s.activeMissions)}
                  note={`${s.missions} in total`}
                />
                <Stat label="Invested" value={gbp(s.investment)} note="All mission costs to date" />
                <Stat
                  label="Potential value"
                  value={gbp(s.value.potential)}
                  note="Assumed or modelled — not bankable"
                />
                <Stat
                  label="Evidenced value"
                  value={gbp(s.value.evidenced)}
                  note="Observed or evidenced"
                />
                <Stat
                  label="Realised value"
                  value={gbp(s.value.realised)}
                  note="Banked and confirmed"
                />
                <Stat
                  label="Experiments completed"
                  value={String(s.experimentsCompleted)}
                  note={`${s.experimentsRunning} running`}
                />
                <Stat
                  label="Significant decisions"
                  value={String(s.decisions)}
                  note={`${s.decisionsAwaitingReview} awaiting review`}
                />
                <Stat
                  label="Median decision latency"
                  value={`${s.medianDecisionLatency} days`}
                  note="Question raised to decision taken"
                />
              </dl>
              <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
                Potential value is excluded from evidenced and realised totals by construction.{" "}
                {s.value.nonFinancial} non-financial value records are tracked separately and never
                converted to money.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Hypotheses</h2>
              <dl className="mt-4 grid gap-8 sm:grid-cols-4">
                <Stat label="Supported" value={String(s.hypothesesSupported)} />
                <Stat
                  label="Disproved"
                  value={String(s.hypothesesDisproved)}
                  note="Prevented unnecessary investment"
                />
                <Stat label="Inconclusive" value={String(s.hypothesesInconclusive)} />
                <Stat label="Currently testing" value={String(s.hypothesesTesting)} />
              </dl>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Flow economics</h2>
              <dl className="mt-4 grid gap-8 sm:grid-cols-3">
                <Stat
                  label="Median days to first experiment"
                  value={String(s.medianDaysToFirstExperiment ?? "—")}
                />
                <Stat
                  label="Median days to meaningful evidence"
                  value={String(s.medianDaysToEvidence ?? "—")}
                />
                <Stat
                  label="Patterns"
                  value={`${s.provenPatterns} proven / ${s.emergingPatterns} emerging`}
                />
              </dl>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">Missions</h2>
              <ul className="mt-4 divide-y rounded-lg border bg-card">
                {dataset.missions.map((m) => {
                  const v = valueTotals(dataset.values.filter((x) => x.missionId === m.id));
                  const weakest = Object.entries(m.health).sort(
                    (a, b) => a[1].score - b[1].score,
                  )[0];
                  return (
                    <li key={m.id} className="p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag
                          tone={
                            m.status === "Stopped"
                              ? "danger"
                              : m.status === "Paused"
                                ? "caution"
                                : "accent"
                          }
                        >
                          {m.status}
                        </Tag>
                        <Tag>{m.stage}</Tag>
                      </div>
                      <h3 className="mt-2 font-semibold">
                        <Link to="/missions/$slug" params={{ slug: m.slug }} className="underline">
                          {m.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {gbp(investment(m.id))} invested · potential {gbp(v.potential)} · evidenced{" "}
                        {gbp(v.evidenced)} · realised {gbp(v.realised)} · weakest health dimension:{" "}
                        {weakest?.[0]} ({weakest?.[1].score}/5)
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </details>
      </div>
    </Shell>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-sans text-3xl font-bold tracking-tight">{value}</dd>
      {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
