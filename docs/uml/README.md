# UML phase — plan, conventions and deliverables

Before writing a single line of backend code, the team needs one coherent model that
everybody codes against. This folder holds that model, its sources, and the rules we
follow to keep it consistent.

## Where the model comes from

Three ISM documents are the **authoritative baseline** (they are the "contract" between
the design team and us):

| Baseline document | What it gives us | State |
|---|---|---|
| `UC_diagram.pdf` (6 p.) | General use-case diagram, 6 actors, UC1–UC16 catalogue, per-actor views | complete, needs the team version |
| `Class_Diagram.pdf` (9 p.) | General class diagram, 13 classes, 11 enumerations, 23 associations, data dictionary | complete, needs review against the UCs |
| `2-Manage_User.pdf` (29 p.) | The **template** for a detailed use case: UC2 spec, scenarios A1–A4 / E1–E6 / U1–U4, BR1–BR8, 5 MVC sequence diagrams (+5 decomposed), 21 HMI prototypes | the model to reproduce for the 15 other UCs |

Everything else in the ISM package is per-team material with **different numbering and
class names**; it is reference only, never a source of truth. See
[`../design/README.md`](../design/README.md) for the mapping.

The three baseline files are other students' work, so they are not committed here: their
version is registered in [`../design/baseline/PROVENANCE.md`](../design/baseline/PROVENANCE.md)
(with SHA-256), and that registered copy is the one every diagram must match.

## What we must produce

| # | Artefact | Why | Folder |
|---|---|---|---|
| 1 | Glossary and naming rules | Same actors, same UC numbers, same class names everywhere (explicit ISM requirement) | `docs/uml/glossary.md` |
| 2 | General use-case diagram v2 | Team version of the 16 UCs, with the gaps we add | `docs/uml/use-cases/` |
| 3 | Use-case catalogue | One row per UC: actor, trigger, pre/post-conditions, priority, brief feature | `docs/uml/use-cases/catalogue.md` |
| 4 | Detailed specification per UC | The UC2 template, applied to UC1, UC3–UC16 | `docs/uml/use-cases/UCxx-*.md` |
| 5 | Sequence diagrams per UC | Nominal + every alternative/exception flow, on the **adapted** layered model | `docs/uml/sequence/UCxx-*.puml` |
| 6 | Class diagram v2 + class zooms | Static model that supports every UC, plus the per-UC view | `docs/uml/class/` |
| 7 | ERD + table definitions | Feeds the database initialisation script (deliverable 8.3) | `docs/uml/class/erd.puml` |
| 8 | State machines | Every enumeration that drives a workflow (order, shipment, batch, alert, recall, user) | `docs/uml/state/` |
| 9 | Activity diagrams | The two algorithmic rules: FEFO batch selection, transport recommendation | `docs/uml/activity/` |
| 10 | HMI inventory + wireframes | Screen list, navigation map, prototypes per profile | `docs/uml/hmi/` |
| 11 | Traceability matrix | brief feature ↔ UC ↔ class ↔ HMI ↔ API endpoint | `docs/uml/traceability.md` |
| 12 | Design change log | Every deviation from the ISM design, with the reason (graded, report item e) | [`../architecture/design-change-log.md`](../architecture/design-change-log.md) |

## Conventions

- **Language**: English for every diagram, title, attribute and document.
- **Tooling**: PlantUML (`.puml`, text, reviewable in a PR) for class, sequence, state and
  activity diagrams; Mermaid allowed for the architecture diagram in Markdown.
  Every `.puml` must render with `plantuml -checkonly` and its PNG export is committed
  next to it under `docs/uml/export/`.
- **Naming**:
  - actors exactly as in the baseline: `Administrator`, `Regional Planner`,
    `Pharmacist / Site Manager`, `Regulatory / Quality Officer`, `Supplier`, `E-mail Service`;
  - use cases `UC1` … `UC16` with the baseline titles, never renumbered;
  - classes exactly as in the class diagram: `User`, `Site`, `Client`, `DistributionCenter`,
    `Product`, `Batch`, `Stock`, `Order`, `Shipment`, `Supplier`, `TransportMode`, `Alert`,
    `Recommendation`, `Recall`, `AuditLog`;
  - associations with the baseline labels (`holds`, `works at`, `concerns`, `uses`, …).
- **One UC = four files**: specification (`.md`), sequence diagrams (`.puml`), class zoom
  (in the specification), HMI reference (screen ids). No UC is "done" until all four exist.
- **Layering**: the ISM model is boundary–control–entity (view → controller → entity, with
  the business rules *in the controller*). Our implementation is Spring Boot:
  controller → service → repository, rules in the service. The mapping decision is
  recorded in [`../architecture/design-change-log.md`](../architecture/design-change-log.md)
  and **every sequence diagram uses the adapted lifelines**, never the raw ISM ones.

## Definition of done for the UML phase

1. All 16 UCs have a specification, at least one nominal sequence diagram, every
   alternative/exception flow from the specification, a class zoom and its HMI screens.
2. The class diagram loads every attribute used in a specification or a wireframe, and
   every class is used by at least one UC — no orphan class, no orphan attribute.
3. Every enum in the class diagram has a state machine, and every state machine matches
   the transitions written in the specifications.
4. The traceability matrix links each mandatory feature of the brief to a UC and to the
   screens that implement it.
5. The design change log lists every deviation, each with a reason.
6. A teammate who did not write a UC can explain it reading only its four files.

## Workflow

- Branch `docs/uml-<uc-or-topic>`, one pull request per UC or per small batch, reviewed by
  at least one other member, merged into `development` (never straight into `main`).
- Pull requests that touch a diagram also update the matching specification and the
  traceability row — otherwise they are not mergeable.
- Open questions about the ISM design go to the design change log, not to a chat message.

## Jira

- [`backlog.md`](backlog.md) — the epics, the stories, the acceptance criteria and the
  suggested split between the five members.
- [`jira-import.csv`](jira-import.csv) — the same backlog as a file Jira can import
  (*Settings → System → External system import → CSV*).
