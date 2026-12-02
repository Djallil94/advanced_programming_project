# ISM design reference

The Information Systems Modeling (ISM) students designed the solution we have to
implement. This folder documents how their design maps onto our implementation, so that
every technical decision can be traced back to the design it comes from.

## Authoritative baseline

Three documents form the baseline we implement, in this order of authority:

| Document | Content |
|---|---|
| `UC_diagram.pdf` | Actors, UC1–UC16 catalogue, general and per-actor use-case diagrams |
| `Class_Diagram.pdf` | Class diagram, data dictionary, enumerations, associations |
| `2-Manage_User.pdf` | Template of a detailed use case (scenarios, rules, MVC sequence diagrams, HMI prototypes) |

They are other students' work and are **not committed** here. Their size, hash, date and
shared location are registered in [`baseline/PROVENANCE.md`](baseline/PROVENANCE.md) —
always work from that version.

The rest of the ISM package (per-use-case documents from other teams) uses different
numbering and class names. It is reference only: when it disagrees with the baseline, the
baseline wins, and the difference goes in the design change log.

## Where the design package lives

The package distributed in class is 27.7 MB and contains other teams' documents and
personal names, so it is **not committed** to this public repository. This is a team
decision recorded here; keep a local copy for the team.

## What the package contains

| Artefact | Purpose for us |
|---|---|
| Use-case diagram (global and per use case) | Actors, scope, pre/post-conditions |
| Sequence diagrams (nominal + alternative flows) | Interaction order, services to expose |
| Class diagram | Candidate entities, attributes, relationships |
| HMI / prototype (PDF, HTML or images) | Screen structure and navigation to respect |

## Use cases referenced by the brief

Dashboard, manage users, manage data, manage stock, view site stock, view incoming
deliveries, view orders, manage shipment, handle quality issue, trigger a network-wide
recall, review and adjust the system recommendation, request an exceptional replenishment.

## Mapping: ISM artefact → implementation

| Use case | Design artefact (file in the package) | Backend module | Frontend screen | Status |
|---|---|---|---|---|
| View dashboard | `1 – View dashboard.pdf` | _tbd_ | _tbd_ | not started |
| Manage users | `2 Manage User.pdf`, `Projet OO system/2-Manage User.pdf` | _tbd_ | _tbd_ | not started |
| Manage data | `Use Case 4_Manage Data_TEMGOUA Igor/` | _tbd_ | _tbd_ | not started |
| Manage stock | `3-Manage-Stock-Noa-Isabey.pdf` | _tbd_ | _tbd_ | not started |
| View site stock | `DUVAL Kelvish - View site stock/` | _tbd_ | _tbd_ | not started |
| View orders | `Blondelle_KAWA/Report_View_Orders.pdf` | _tbd_ | _tbd_ | not started |
| View incoming deliveries | `9- View incoming deliveries .pdf` | _tbd_ | _tbd_ | not started |
| Manage shipment | `7 - Manage Shipment Marin T.pdf` | _tbd_ | _tbd_ | not started |
| Handle quality issue | `12 – Handle Quality Issue (3).pdf` | _tbd_ | _tbd_ | not started |
| Trigger network-wide recall | `TIH Meriem/11 – Trigger a network-wide recall=Meriem Tih 20251978.pdf` | _tbd_ | _tbd_ | not started |
| Review system recommendation | `13 Review System Recommendation.pdf` | _tbd_ | _tbd_ | not started |
| Adjust system recommendation | `10 - Adjust System Recommendation.pdf` | _tbd_ | _tbd_ | not started |
| Request exceptional replenishment | `15 - Request exceptional Replenishment JALAGUIER.pdf`, `UC15_diagrammes_et_IHM/` | _tbd_ | _tbd_ | not started |
| Global class model | `Class_Diagram_Project.jpg`, `Projet OO system/Class Diagram.pdf` | domain model | — | not started |
| Global use-case model | `ucd_projet.jpg`, `ucd avec numéro.jpeg` | — | navigation | not started |

Update the status column as work progresses; record every deviation in
[`../architecture/design-change-log.md`](../architecture/design-change-log.md).
