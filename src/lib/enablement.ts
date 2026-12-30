import type { Decision, Mission, PatternRecord } from "@/data/types";

export function engagementContext(mission: Mission) {
  return {
    archetype: mission.technologyEngagement?.archetype ?? null,
    summary: mission.technologyEngagement?.summary ?? null,
    ownerId: mission.technologyEngagement?.ownerId ?? null,
  };
}

// Domains are recorded, ownership attribution is not inferred from a domain.
export function technicalDomainDecisions(decisions: Decision[]) {
  return decisions.filter((decision) =>
    ["Architecture", "Technology", "Data", "AI"].includes(decision.domain),
  );
}

export function patternEvidenceCheck(pattern: PatternRecord) {
  const missions = new Set(pattern.missionsObserved).size;
  const evidence = new Set(pattern.evidenceIds).size;
  const minimum = pattern.status === "Proven" ? 4 : pattern.status === "Emerging" ? 2 : 1;
  return {
    missions,
    evidence,
    minimum,
    meetsMinimum: missions >= minimum && evidence > 0,
    // Independent support, fit and limitations still require human review.
  };
}

// Exact recorded dependencies only. Recurrence does not prove a technical cause.
export function recurringDependencies(missions: Mission[]) {
  const groups = new Map<string, { description: string; missionIds: Set<string> }>();
  for (const mission of missions) {
    for (const dependency of mission.dependencies) {
      const key = dependency.on.trim().toLowerCase();
      if (!key) continue;
      const item = groups.get(key) ?? { description: dependency.on, missionIds: new Set<string>() };
      item.missionIds.add(mission.id);
      groups.set(key, item);
    }
  }
  return [...groups.values()]
    .filter((group) => group.missionIds.size > 1)
    .map((group) => ({ description: group.description, missionIds: [...group.missionIds] }))
    .sort((a, b) => b.missionIds.length - a.missionIds.length);
}
