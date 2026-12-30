import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { dataset } from "@/data/seed";
import { engagementContext } from "@/lib/enablement";

export const Route = createFileRoute("/missions/")({
  head: () => ({
    meta: [
      { title: "Technology engagements — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Fictional mission context for technology engagement, customer outcomes and delivery constraints.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Technology engagements — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Explore technology contribution without duplicating mission management.",
      },
    ],
  }),
  component: Missions,
});

const tone = (s: string): "danger" | "caution" | "positive" | "accent" =>
  s === "Stopped"
    ? "danger"
    : s === "Paused"
      ? "caution"
      : s === "Complete"
        ? "positive"
        : "accent";

function Missions() {
  return (
    <Shell>
      <PageHeader
        eyebrow="Delivery-team context"
        title="Technology engagements"
        lede="Missions provide the context for technology’s contribution. Wider outcomes, ownership and health belong to the delivery team; technology engagement details remain unknown until recorded."
      />
      <ul className="mx-auto max-w-7xl divide-y px-6 py-4">
        {dataset.missions.map((m) => {
          const engagement = engagementContext(m);
          return (
            <li key={m.id} className="py-8">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone={tone(m.status)}>{m.status}</Tag>
                <Tag>{m.stage}</Tag>
                <span className="text-sm text-muted-foreground">{m.partner}</span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold">
                <Link to="/missions/$slug" params={{ slug: m.slug }} className="hover:underline">
                  {m.name}
                </Link>
              </h2>
              <p className="mt-2 max-w-3xl text-muted-foreground">{m.description}</p>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-muted-foreground">Technology delivery archetype</dt>
                  <dd>{engagement.archetype ?? "Not yet recorded"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Technology contribution</dt>
                  <dd>{engagement.summary ?? "Not yet recorded"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Wider mission hypothesis confidence</dt>
                  <dd>{m.confidence}% · delivery-team context</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}
