import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { TechnologyDiagram } from "@/components/TechnologyDiagram";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CustomerFirst OS — How we enable delivery through technology" },
      {
        name: "description",
        content:
          "The evolving operating system for the technology profession within CustomerFirst, supporting multidisciplinary delivery teams.",
      },
      { property: "og:title", content: "CustomerFirst OS" },
      {
        property: "og:description",
        content: "How we enable delivery through technology.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const ENTRIES = [
  {
    to: "/how-we-work",
    title: "Understand how technology supports delivery",
    body: "Explore our philosophy, engagement models and collaboration guidance.",
  },
  {
    to: "/technology-architecture",
    title: "Find technology practices, standards and tools",
    body: "Use architecture guidance and emerging technology practices, not invented mandatory policies.",
  },
  {
    to: "/decisions",
    title: "Make or record a technical decision",
    body: "Explore evidence-led decisions and portable templates in GitHub.",
  },
  {
    to: "/patterns",
    title: "Explore reusable patterns and collective learning",
    body: "Discover previous approaches, evidence and limitations before creating something new.",
  },
  {
    to: "/missions",
    title: "Understand technology’s contribution to missions",
    body: "Use delivery-team context to understand engagement needs and technical constraints.",
  },
] as const;

function Home() {
  return (
    <Shell>
      <section className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            CustomerFirst OS
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-sidebar-foreground/85 md:text-2xl">
            How we enable delivery through technology.
          </p>
          <p className="mt-8 max-w-2xl text-base text-sidebar-foreground/70">
            CustomerFirst OS is the evolving operating system for the technology profession within
            CustomerFirst. It brings together our technology principles, practices, standards,
            decision-making frameworks, reusable approaches and collective learning into a shared
            environment that supports our contribution to multidisciplinary delivery teams.
          </p>
          <p className="mt-6 max-w-2xl text-base text-sidebar-foreground/70">
            We enable safe and rapid experimentation, remove technical constraints and delivery
            friction, and develop reusable capabilities. Other professions are our collaborators,
            not subjects of technology governance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Find what you need</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-2">
          {ENTRIES.map((e) => (
            <Link
              key={e.to}
              to={e.to}
              className="group bg-card p-8 transition-colors hover:bg-surface last:md:col-span-2"
            >
              <h3 className="text-xl font-semibold group-hover:underline">{e.title}</h3>
              <p className="mt-2 text-muted-foreground">{e.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-semibold">How we deploy technology capability</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Three delivery archetypes, not sequential stages or mandatory team structures.
          </p>
          <TechnologyDiagram kind="models" />
          <Link
            to="/how-we-work/$"
            params={{ _splat: "operating-model/delivery-archetypes" }}
            className="underline"
          >
            Explore the delivery archetypes
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Learning strengthens the OS</h2>
        <TechnologyDiagram kind="loop" />
        <Link to="/insights" className="underline">
          Explore collective learning
        </Link>
      </section>
      <section className="border-t bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="text-2xl font-semibold">What we enable others to achieve</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Our measure of effectiveness as a technology profession is not simply the technology we
            build, but what we enable others to achieve.
          </p>
          <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
            Customer outcomes provide context. CustomerFirst performance reporting remains separate;
            this OS focuses on how technology enables delivery teams.
          </p>
        </div>
      </section>
    </Shell>
  );
}
