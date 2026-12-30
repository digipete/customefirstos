---
id: cf-practice-integration-interoperability
title: Integration and interoperability
description: "Connect services while preserving meaning, reliability and future choice."
type: practice
section: practices
status: proposed
maturity: emerging
owner:
  profession: Technology
version: 0.6
created: 2026-12-30
reviewed: 2026-12-30
applies_to:
  - discovery
  - define
  - experiment
  - deliver
tags:
  - technology-enablement
related:
  - cf-principles
  - cf-test-learn
  - cf-pattern-library
---

# Integration and interoperability

Explore existing interfaces, contracts, identity arrangements and platform capabilities before building new integrations.

## Make dependencies explicit

Identify interface owners, access, data semantics, versioning, rate limits, failure modes and change notification. Test contracts and representative failures, including partial availability and duplicate events.

## Preserve choice

Prefer documented interoperable interfaces with explicit trade-offs. Consider coupling, migration and exit costs. Record compatibility assumptions and operational responsibility; do not assume an undocumented dependency will remain stable.

> Emerging guidance for human review, not an agreed mandatory standard. Technology stewardship is proposed; a named owner has not been assigned.
