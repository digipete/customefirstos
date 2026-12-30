import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, PageHeader, Tag } from "@/components/Shell";
import { dataset } from "@/data/seed";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence — CustomerFirst OS" },
      {
        name: "description",
        content:
          "Evidence helps technology and delivery teams reduce uncertainty, with explicit strength and provenance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Evidence — CustomerFirst OS" },
      {
        property: "og:description",
        content: "Supporting and disconfirming evidence for delivery and technical decisions.",
      },
    ],
  }),
  component: Evidence,
});

function Evidence() {
  const e = dataset.evidence;
  const count = (s: string) => e.filter((x) => x.strength === s).length;
  return (
    <Shell>
      <PageHeader
        eyebrow="Evidence standard"
        title="Evidence"
        lede="Use evidence to understand feasibility, technical choices and delivery uncertainty. Supporting and disconfirming evidence matter equally. Wider mission evidence is context, not automatically technology-owned."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-sm text-muted-foreground">
          {e.length} records · {count("Strong")} strong · {count("Moderate")} moderate ·{" "}
          {count("Weak")} weak
        </p>
        <ul className="mt-8 divide-y rounded-lg border bg-card">
          {e.map((x) => {
            const m = dataset.missions.find((mm) => mm.id === x.missionId)!;
            return (
              <li key={x.id} className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag
                    tone={
                      x.strength === "Strong"
                        ? "positive"
                        : x.strength === "Moderate"
                          ? "accent"
                          : "caution"
                    }
                  >
                    {x.strength}
                  </Tag>
                  <span className="text-sm text-muted-foreground">
                    {x.type} · {x.date} ·{" "}
                    <Link to="/missions/$slug" params={{ slug: m.slug }} className="underline">
                      {m.name}
                    </Link>
                  </span>
                </div>
                <p className="mt-2">{x.description}</p>
                <p className="text-sm text-muted-foreground">
                  Supports: {x.supports.join(", ") || "—"} · source: {x.source}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Challenges: {x.challenges.join(", ") || "None recorded"} · Confidence{" "}
                  {x.confidence}%
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </Shell>
  );
}
