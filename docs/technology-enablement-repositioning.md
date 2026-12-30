# Technology enablement repositioning

## Purpose and scope

CustomerFirst OS serves the technology profession within CustomerFirst, enabling multidisciplinary delivery. Its strapline is “How we enable delivery through technology.” It is not the organisation’s performance platform or a parallel mission-management tool.

## Experience and information architecture

The homepage now provides five technology-focused journeys, three delivery archetypes drawing on one shared foundation, and a learning loop that feeds delivery experience back into the OS. Whole-mission financial headlines have been removed from the homepage.

Existing URLs remain unchanged. User-facing labels now include How we enable delivery, Technology engagements, Patterns and capabilities, and Technology portfolio. Technology & Architecture remains a dedicated section.

Canonical guidance remains in `/content` Markdown. Existing identifiers and filenames are retained. Philosophy, organisation, engagement, delivery-stage and governance guidance now explain technology’s contribution. Architecture, software engineering, AI and data practices are distinct; six new emerging technical practices cover experimentation, integration, trust, environments, readiness and developer experience. Product, research, service design, content design, delivery management and people/change URLs remain available as separate collaboration guidance rather than technology-owned practice areas.

Archetype descriptions and learning steps are read from canonical Markdown by the shared visual renderer. They are not duplicated guidance in React.

## Retained functionality and data

Mission, hypothesis, experiment, decision, evidence, pattern, insight, finance and analytical records remain intact. Missions provide delivery-team context; explicitly recorded technology engagement information is optional and unknown by default. No archetype, named owner or investment attribution was assigned to existing examples.

Decision views retain options, evidence, trade-offs, owners and review dates, and now expose decisions and review outcomes. Experiments retain hypotheses, results, confidence and recommendations; technology contribution is explicitly unrecorded in existing examples. Pattern records retain context, application history, evidence, outcomes and lessons. Their illustrative maturity labels are not automatically promoted; minimum counts are checked and independent support still requires human review.

Wider mission finance remains in the portfolio under an expandable contextual section. Existing flow, health, decision and insight analytics remain, alongside technical-domain latency and exact recorded shared dependencies. Technical domains do not establish ownership; shared dependency names do not establish a technical cause. An OS change suggestion is no longer presented as proof of a published change.

## Information handling and remaining review

A shared public demonstration notice identifies all operational records, people, partners and financial figures as fictional. No real partner-sensitive records, private personal information or internal financial information were added.

New and rewritten guidance is emerging for human review, not a fabricated agreed mandatory policy. Existing stewardship metadata is retained; the Technology role on new proposed content is proposed stewardship rather than a named appointment. Engagement archetypes, technology ownership, technical constraint attribution, technology-specific costs and reusable component ownership remain unrecorded until evidence supports them.

No Cloud, CMS, CSAT dashboard, second knowledge store or duplicate mission-management system was introduced. No route was removed, so no redirects were required. No existing record was deleted.

## Verification

- 75 canonical documents validated; 24 tests passed.
- Lint completed without errors, retaining six pre-existing UI fast-refresh warnings.
- Browser checks exercised the homepage, manual, collaboration deep links, archetypes, architecture detail, engagements, decisions, experiments, evidence, patterns, insights, contextual portfolio and analytics, including mobile layouts.
- GitHub Pages export generated 95 routes with base-prefixed assets, `.nojekyll` and `404.html`.
- The exported site was served locally under `/customefirstos/`; direct visits, refreshes and navigation were exercised on legacy and new guidance URLs.
- This verifies local export compatibility, not that GitHub Actions has published this revision. Publication remains with the existing deployment workflow.
