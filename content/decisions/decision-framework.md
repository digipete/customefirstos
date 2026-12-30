---
id: cf-decision-framework
title: Technology decision framework
description: "Evidence-led technical decisions with explicit ownership, trade-offs and review."
type: practice
section: decisions
status: live
maturity: emerging
owner:
  profession: Leadership
version: 0.6
created: 2026-02-10
reviewed: 2026-12-30
applies_to:
  - discovery
  - define
  - experiment
tags:
  - decisions
  - governance
related:
  - cf-evidence-standard
  - cf-minimum-viable-governance
  - cf-architecture-assurance
  - cf-principle-smallest-safe-decision
---

# Technology decision framework

A significant technical decision is one whose consequences, exposure or reversibility merit a record.

```mermaid
flowchart LR
Q[Question] --> E[Evidence] --> O[Options] --> T[Trade-offs] --> D[Decision] --> R[Review]
R -.-> Q
```

## Decide in delivery

Record the question, context, evidence, credible options, accepted trade-offs, decision, accountable owner, decision date and review date or trigger. Include doing nothing when credible. Explain reversibility and consequences for the service.

## Respect decision rights

Distinguish technology-owned choices from wider mission decisions to which technology contributes. A technical domain label alone does not prove technology ownership. Agree authority with the team and partner; do not assign it by inference.

## Review with evidence

Use architecture decision records for structural choices. Review when assumptions, exposure or evidence change. Governance should support the next safe decision, not form a separate approval queue.

## Avoid

Straw-man options, decisions recorded only after the fact, unowned reviews and commitments larger than the evidence supports.

> Emerging guidance for human review. This is not an agreed mandatory technology policy. Existing metadata identifies the guidance stewardship role, not a newly assigned individual.
