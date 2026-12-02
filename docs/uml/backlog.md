# UML phase — backlog

23 items in 7 epics, sized for the five members. Estimates are story points
(1 ≈ half a day, 2 ≈ one day, 3 ≈ one and a half days, 5 ≈ two to three days).
`Depends on` lists the item that must be merged first.

> The same content is in [`jira-import.csv`](jira-import.csv) for a direct Jira import.

---

## Start here — Sprint 0 (21 points, one week)

These seven items produce the *skeleton* of the model; everything else builds on them.

| Order | Item | Estimate |
|---|---|---|
| 1 | [UML-01](#uml-01) Diagram tooling and folder structure | 2 |
| 2 | [UML-02](#uml-02) Import and freeze the ISM baseline | 2 |
| 3 | [UML-03](#uml-03) Glossary and naming rules | 3 |
| 4 | [UML-04](#uml-04) Map the ISM MVC model onto the Spring layered architecture | 3 |
| 5 | [UML-05](#uml-05) General use-case diagram v2 | 3 |
| 6 | [UML-06](#uml-06) Use-case catalogue (16 UCs) | 5 |
| 7 | [UML-21](#uml-21) Gap analysis against the project brief | 3 |

---

## Epic UML-E1 — Model foundation and governance

### UML-01
**Tooling and folder structure** · Task · 2 pts · no dependency · *Owner: JackyHuang75414*

Install and pin PlantUML (CLI or IDE plugin), create the folder tree
`docs/uml/{use-cases,sequence,class,state,activity,hmi,export}`, and record the decision.

- [ ] A `.puml` file under `docs/uml/sequence/` renders with one documented command.
- [ ] The command is written in `docs/uml/README.md`; PNG exports go to `docs/uml/export/`.
- [ ] Folder tree exists with a one-line `README.md` in each folder.

### UML-02
**Register and freeze the ISM baseline** · Task · 2 pts · no dependency · *Owner: JackyHuang75414*

The three baseline documents (`UC_diagram.pdf`, `Class_Diagram.pdf`, `2-Manage_User.pdf`)
are other students' work, so they are not committed to this public repository (team
decision). Register them instead so everyone uses the same version.

- [ ] `docs/design/baseline/PROVENANCE.md` lists the three files with their size, SHA-256,
      the date received and the shared location where the team keeps them.
- [ ] `docs/design/README.md` points to that file as the authoritative baseline.
- [ ] A copy of the three files exists in the team's shared drive, so nobody works from a
      stale local copy.

### UML-03
**Glossary and naming rules** · Task · 3 pts · after UML-02 · *Owner: Djallil94*

One page everyone codes against: the 6 actors, the 16 use-case ids and titles, the 15
classes, the 11 enumerations and their values, and the association labels, copied
verbatim from the baseline.

- [ ] `docs/uml/glossary.md` lists actors, UCs, classes, enumerations and association labels.
- [ ] Each entry says where it comes from (baseline page) and any spelling we standardise.
- [ ] A reviewer checks the glossary against the baseline and finds no divergence.

### UML-04
**Map the ISM MVC model onto the Spring layered architecture** · Task · 3 pts · after UML-03 · *Owner: JackyHuang75414*

The ISM diagrams use boundary–control–entity with the business rules *inside the
controller* (`2-Manage_User.pdf` p.6) and no service or repository. Our backend is
`controller → service → repository`, rules in the service (course requirement).

- [ ] A decision record in [`../architecture/design-change-log.md`](../architecture/design-change-log.md)
      states what the design says, what we do instead, and why.
- [ ] The record defines the lifeline set every sequence diagram will use:
      `:Actor`, `:View`, `:Controller`, `:Service`, `:Repository`, `:Database`.
- [ ] The record defines how the ISM `:User` entity methods (`getRole`, `findByCriteria`,
      `countActiveAdmins`, …) split between service and repository.
- [ ] A one-page example (UC2 consult/search) redrawn with the new lifelines is attached.

---

## Epic UML-E2 — Use-case model

### UML-05
**General use-case diagram v2** · Story · 3 pts · after UML-03 · *Owner: JackyHuang75414*

Redraw `UC_diagram.pdf` p.3 as a PlantUML diagram we own, plus the 5 per-actor views.

- [ ] `docs/uml/use-cases/general-uc.puml` + export, same actors, same 16 UCs, same
      `include`/`extend`/generalization relations as the baseline.
- [ ] One `.puml` per actor (`administrator`, `regional-planner`, `pharmacist`,
      `quality-officer`, `supplier`).
- [ ] Every difference from the baseline (added, renamed, removed UC) is in the design
      change log.

### UML-06
**Use-case catalogue** · Story · 5 pts · after UML-05 · *Owner: Djallil94*

Expand the baseline table (p.6) into a working catalogue.

- [ ] `docs/uml/use-cases/catalogue.md` has one row per UC with: id, title, primary actor,
      secondary actor, trigger, pre-conditions, post-conditions, relations, priority
      (must / should / could), and the brief feature it serves (F1–F6 or optional).
- [ ] Every mandatory feature F1–F6 of the brief is covered by at least one UC, or the gap
      is listed in UML-21.
- [ ] Priority is agreed in a review — not written by one person alone.

### UML-07
**Per-actor use-case views** · Task · 2 pts · after UML-05 · *Owner: chealeanpenhchakrith*

The five actor diagrams, each with a short paragraph on what that profile can and cannot do.

- [ ] Five diagrams render, each with its actor's UCs only.
- [ ] Each has a 3–5 line description consistent with `catalogue.md`.

---

## Epic UML-E3 — Detailed specifications and sequence diagrams

One item per actor group. Each item produces, **per UC**: the specification (the UC2
structure: use case in the system, detailed UC diagram, success scenario, alternative
flows, business rules, non-functional requirements), the sequence diagrams (nominal +
each alternative/exception flow) on the adapted lifelines, and the class zoom.

### UML-08
**Specification template + UC2 pilot** · Task · 3 pts · after UML-04 · *Owner: JackyHuang75414*

Turn `2-Manage_User.pdf` into `docs/uml/use-cases/_template.md` (section order, tables,
ids for scenarios `A*`/`E*`/`U*` and rules `BR*`) and rewrite UC2 with it as the reference.

- [ ] `_template.md` exists with every section the UC2 document uses.
- [ ] `UC02-manage-users.md` follows the template and references the 21 HMI screens by id.
- [ ] The 5 sequence diagrams of UC2 are redrawn on the new lifelines as the worked example.
- [ ] The template is approved by one reviewer before batch work starts.

### UML-09
**Batch A — Administrator (UC1, UC3, UC4, UC5)** · Story · 5 pts · after UML-08 · *Owner: JackyHuang75414*

- [ ] Four specifications, each with scenarios, business rules, NFRs and HMI references.
- [ ] At least one nominal + every alternative flow as a sequence diagram per UC.
- [ ] Class zoom per UC; every attribute used exists in the class diagram.
- [ ] UC5 states the 3–4 dashboard indicators with their exact definition and threshold.

### UML-10
**Batch B — Regional Planner (UC6, UC7, UC8, UC9)** · Story · 5 pts · after UML-08 · *Owner: Djallil94*

- [ ] Four specifications with scenarios, business rules, NFRs and HMI references.
- [ ] Sequence diagrams cover UC9 `extend` of UC8, and the FEFO rule in UC7/UC8.
- [ ] Class zoom per UC, including `Recommendation` and its states.

### UML-11
**Batch C — Pharmacist / Site Manager (UC10, UC11, UC12, UC13)** · Story · 5 pts · after UML-08 · *Owner: chealeanpenhchakrith*

- [ ] Four specifications with scenarios, business rules, NFRs and HMI references.
- [ ] Sequence diagrams cover the `include` of UC12 in UC11 and the shared stock pool rule.
- [ ] Class zoom per UC, including `Stock`, `Batch` and the site scope rule.

### UML-12
**Batch D — Quality Officer and Supplier (UC14, UC15, UC16)** · Story · 5 pts · after UML-08 · *Owner: yinghui-ren*

- [ ] Three specifications with scenarios, business rules, NFRs and HMI references.
- [ ] UC15 sequence diagrams show the network-wide effect (every site that received the
      batch), and the recall state changes.
- [ ] UC16 defines exactly which fields a supplier may see (restricted, read-only).

### UML-13
**Coverage review of the sequence diagrams** · Task · 2 pts · after UML-09…UML-12 · *Owner: RyotaSh*

- [ ] A checklist per UC: every `A*`, `E*` and `U*` scenario has a diagram or a documented
      reason for not having one.
- [ ] Every `BR*` rule appears in at least one specification and one sequence diagram.
- [ ] The result is recorded in `docs/uml/sequence/COVERAGE.md`.

---

## Epic UML-E4 — Static model

### UML-14
**Class diagram v2** · Story · 5 pts · after UML-13 · *Owner: RyotaSh*

Review the baseline class diagram against the 16 specifications and correct it.

- [ ] `docs/uml/class/class-diagram.puml` + export: 15 classes, attributes with types,
      operations with visibility, association names and multiplicities.
- [ ] Every attribute referenced in a specification exists; every existing attribute is
      used by at least one UC (or is justified).
- [ ] `Site` is unambiguously defined: abstract with `Client` / `DistributionCenter`
      children (the baseline contradicts itself on p.6 vs p.11).
- [ ] The 11 enumerations are complete, with every value used by a specification.
- [ ] Every change from the baseline is in the design change log.

### UML-15
**Class zooms per use case** · Task · 3 pts · after UML-14 · *Owner: RyotaSh*

The zoom UC2 has, generalised to the other UCs: only the classes and association ends the
UC touches, with a legend marking group classes vs proposed classes.

- [ ] At least one zoom per actor batch, and one per UC for the complex ones (UC7, UC8, UC11, UC15).
- [ ] Each zoom is embedded in its specification.

### UML-16
**Relational model (ERD) and table definitions** · Story · 3 pts · after UML-14 · *Owner: RyotaSh*

- [ ] `docs/uml/class/erd.puml` maps every class to a table, every association to a foreign
      key, with types and nullability.
- [ ] `docs/uml/class/tables.md` lists each table, column, type, constraint and index.
- [ ] The document is the input for the database initialisation script (deliverable 8.3)
      and covers GDPR-relevant fields (`password` hash, anonymisation of personal data).

---

## Epic UML-E5 — Behaviour

### UML-17
**State machines** · Story · 3 pts · after UML-14 · *Owner: RyotaSh*

- [ ] One diagram per workflow enumeration: `UserStatus`, `OrderStatus`, `ShipmentStatus`,
      `BatchStatus`, `AlertStatus`, `RecallStatus`, `RecoStatus`.
- [ ] Each transition carries its triggering event and the rule that allows it.
- [ ] Each diagram agrees with the transitions written in the specifications.

### UML-18
**Activity diagrams for the two algorithmic rules** · Story · 3 pts · after UML-09…UML-12

- [ ] FEFO batch selection: candidate batches → filter expired/recalled → sort by expiry →
      allocate → partial allocation case.
- [ ] Transport recommendation: candidate modes → cost, delay, cold-chain filter →
      ranking rule → the case where no option satisfies the constraints.
- [ ] Both diagrams state the rule in words next to the diagram, and the rule is
      implementable without asking a question.

---

## Epic UML-E6 — Human–machine interface

### UML-19
**Screen inventory and navigation map** · Story · 3 pts · after UML-06 · *Owner: chealeanpenhchakrith*

- [ ] `docs/uml/hmi/inventory.md`: every screen the 16 UCs need, with an id (`HMI-xx`),
      the profile(s) that reach it, the UC it serves, and the data displayed.
- [ ] A navigation map per profile, from login to the deepest screen.
- [ ] The 21 screens of UC2 are reused as-is (same ids), not renamed.

### UML-20
**Wireframes for the two priority profiles** · Story · 5 pts · after UML-19 · *Owner: yinghui-ren*

- [ ] Administrator flow: user list, user detail, create/edit, validation, confirmation.
- [ ] Pharmacist flow: site stock, manage stock, incoming deliveries, replenishment request.
- [ ] Each wireframe shows fields, buttons, validation messages and empty states, as the
      UC2 prototypes do.
- [ ] Other profiles are listed as backlog, not silently skipped.

---

## Epic UML-E7 — Consistency, traceability, sign-off

### UML-21
**Gap analysis against the project brief** · Task · 3 pts · after UML-06 · *Owner: JackyHuang75414*

Compare the 16 UCs with the brief and list what the design does not cover. Known items:

- [ ] Retiring the old tracking tool and keeping the legacy reports alive (F6, no UC exists).
- [ ] The **Carrier** profile of the brief: only `Supplier` exists (UC16); `PARTNER` is an
      enum value without a use case.
- [ ] Authentication itself (login, self-service password reset): HMI-01 shows a *Forgot
      your password?* link that no use case specifies.
- [ ] The cold-chain monitoring option: the class diagram recommends a future
      `TemperatureReading`, but no UC or alert flow defines it.
- [ ] The shared stock pool across pharmacy and online channels: described in the class
      diagram, absent from the UCs.
- [ ] Each gap is proposed as *add a UC*, *add a scenario*, or *explicitly out of scope*,
      and the proposal goes in the design change log.

### UML-22
**Traceability matrix** · Task · 3 pts · after UML-13 and UML-16 · *Owner: Djallil94*

- [ ] `docs/uml/traceability.md`: brief feature → UC → specification → class(es) →
      HMI screen(s) → REST endpoint (can be "TBD" for now).
- [ ] Every mandatory feature F1–F6 appears at least once; every optional feature we target
      appears with its implementing UC.
- [ ] The matrix is the checklist used in the final review before coding starts.

### UML-23
**Design review and sign-off with the ISM team and the teacher** · Task · 2 pts · after UML-22 · *Owner: Djallil94*

- [ ] A 30-minute review is held; the open questions from UML-21 are the agenda.
- [ ] The outcome of each question (accepted change / rejected / deferred) is written in
      the design change log with the date.
- [ ] The reviewed state is tagged in Git (`git tag uml-baseline-v1`) so the implementation
      has a fixed reference.

---

## Suggested split between the five members

| Member | Owns | Items |
|---|---|---|
| [@JackyHuang75414](https://github.com/JackyHuang75414) | Foundation, Administrator UCs | UML-01, 02, 04, 05, 08, 09, 21 |
| [@Djallil94](https://github.com/Djallil94) | Glossary, catalogue, planner UCs, traceability | UML-03, 06, 10, 22, 23 |
| [@chealeanpenhchakrith](https://github.com/chealeanpenhchakrith) | Pharmacist UCs, HMI inventory | UML-07, 11, 19 |
| [@yinghui-ren](https://github.com/yinghui-ren) | Quality/Supplier UCs, wireframes | UML-12, 20 |
| [@RyotaSh](https://github.com/RyotaSh) | Static and behaviour models | UML-13, 14, 15, 16, 17 |

UML-18 (activity diagrams) is unassigned on purpose: take it in pairs, it is the item that
most needs a second opinion.

## How an item moves

`To do` → `In progress` (branch `docs/uml-<topic>`) → `In review` (pull request into
`development`, one reviewer) → `Done` (merged, exported PNG committed, traceability row
updated). An item is never moved to `Done` on a branch that is not merged.
