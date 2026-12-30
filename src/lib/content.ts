import * as yaml from "js-yaml";

// Markdown in /content is the canonical source of truth. It is loaded at build
// time so the repository remains usable (and readable) without this app.
const files = import.meta.glob("../../content/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface Frontmatter {
  id: string;
  title: string;
  description: string;
  type: string;
  section: string;
  status?: string;
  maturity?: string;
  owner?: { profession?: string };
  version?: string | number;
  created?: string;
  reviewed?: string;
  applies_to?: string[];
  tags?: string[];
  related?: string[];
  order?: number;
}

export interface Doc extends Frontmatter {
  slug: string;
  path: string;
  body: string;
  githubPath: string;
}

export const GITHUB_REPO = "https://github.com/digipete/CFOS";

function parse(raw: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };
  const data = (yaml.load(match[1] ?? "") ?? {}) as Record<string, unknown>;
  return { data, body: raw.slice(match[0].length) };
}

function build(): Doc[] {
  const docs: Doc[] = [];
  for (const [path, raw] of Object.entries(files)) {
    const { data, body } = parse(raw);
    const rel = path.replace("../../content/", "").replace(/\.md$/, "");
    const fm = data as unknown as Frontmatter;
    if (!fm?.id || !fm?.title) {
      throw new Error(`Malformed frontmatter in content/${rel}.md — id and title are required`);
    }
    docs.push({
      ...fm,
      slug: rel,
      path: `content/${rel}.md`,
      body,
      githubPath: `${GITHUB_REPO}/edit/main/content/${rel}.md`,
    });
  }
  return docs.sort((a, b) => a.slug.localeCompare(b.slug));
}

export const docs: Doc[] = build();

export const SECTION_ORDER = [
  "philosophy",
  "operating-model",
  "delivery",
  "decisions",
  "practices",
  "evidence",
  "patterns",
  "templates",
  "technology-architecture",
] as const;

export const SECTION_LABELS: Record<string, string> = {
  philosophy: "Technology philosophy",
  "operating-model": "Technology organisation and engagement",
  delivery: "Technology across the delivery lifecycle",
  decisions: "Technology governance and decision-making",
  practices: "Technology practices",
  evidence: "Evidence and delivery context",
  patterns: "Patterns and reusable capabilities",
  templates: "Templates",
  "technology-architecture": "Technology & Architecture",
};

export function docsBySection() {
  const groups = SECTION_ORDER.map((section) => ({
    section,
    label: SECTION_LABELS[section],
    docs: docs.filter((doc) => doc.section === section && doc.type !== "collaboration"),
  })).filter((group) => group.docs.length > 0 && group.section !== "technology-architecture");
  return [
    ...groups,
    {
      section: "collaboration",
      label: "Working with other professions",
      docs: docs.filter((doc) => doc.type === "collaboration"),
    },
  ];
}

export function getDoc(slug: string): Doc | undefined {
  return docs.find((doc) => doc.slug === slug);
}

export function getDocById(id: string): Doc | undefined {
  return docs.find((doc) => doc.id === id);
}

export function architectureDocs(): Doc[] {
  return docs.filter((doc) => doc.section === "technology-architecture");
}
