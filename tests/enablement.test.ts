import { describe, expect, it } from "vitest";
import { dataset } from "@/data/seed";
import {
  engagementContext,
  patternEvidenceCheck,
  recurringDependencies,
  technicalDomainDecisions,
} from "@/lib/enablement";

describe("technology enablement attribution", () => {
  it("keeps unrecorded archetypes, summaries and owners unknown", () => {
    expect(engagementContext(dataset.missions[0])).toEqual({
      archetype: null,
      summary: null,
      ownerId: null,
    });
  });
  it("uses only explicitly recorded engagement details", () => {
    expect(
      engagementContext({
        ...dataset.missions[0],
        technologyEngagement: {
          archetype: "Product incubation",
          summary: "Explore an emerging capability",
        },
      }),
    ).toEqual({
      archetype: "Product incubation",
      summary: "Explore an emerging capability",
      ownerId: null,
    });
  });
  it("includes recorded technical domains without reclassifying wider mission decisions", () => {
    const base = dataset.decisions[0];
    expect(
      technicalDomainDecisions([
        { ...base, id: "tech", domain: "Technology" },
        { ...base, id: "mission", domain: "Strategy" },
      ]).map((decision) => decision.id),
    ).toEqual(["tech"]);
  });
  it("requires four distinct missions and evidence before a Proven label meets the minimum", () => {
    const base = { ...dataset.patterns[0], status: "Proven" as const, evidenceIds: ["e1"] };
    expect(
      patternEvidenceCheck({ ...base, missionsObserved: ["m1", "m2", "m3", "m3"] }).meetsMinimum,
    ).toBe(false);
    expect(
      patternEvidenceCheck({ ...base, missionsObserved: ["m1", "m2", "m3", "m4"] }).meetsMinimum,
    ).toBe(true);
    expect(
      patternEvidenceCheck({ ...base, missionsObserved: ["m1", "m2", "m3", "m4"], evidenceIds: [] })
        .meetsMinimum,
    ).toBe(false);
  });
  it("requires two distinct missions and evidence for Emerging", () => {
    const base = { ...dataset.patterns[0], status: "Emerging" as const, evidenceIds: ["e1"] };
    expect(patternEvidenceCheck({ ...base, missionsObserved: ["m1"] }).meetsMinimum).toBe(false);
    expect(patternEvidenceCheck({ ...base, missionsObserved: ["m1", "m2"] }).meetsMinimum).toBe(
      true,
    );
  });
  it("counts recurring dependencies across missions, not duplicate records in one mission", () => {
    const dependency = { id: "dep", description: "Access", on: "Shared platform", status: "Open" };
    const base = dataset.missions[0];
    expect(
      recurringDependencies([{ ...base, id: "m1", dependencies: [dependency, dependency] }]),
    ).toEqual([]);
    expect(
      recurringDependencies([
        { ...base, id: "m1", dependencies: [dependency] },
        { ...base, id: "m2", dependencies: [{ ...dependency, on: " shared platform " }] },
      ]),
    ).toEqual([{ description: "Shared platform", missionIds: ["m1", "m2"] }]);
  });
});
