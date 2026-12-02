# Baseline provenance

The three documents below are the **authoritative** Information Systems Modeling (ISM)
baseline for this project. They are the design we implement and the reference the graded
report is measured against.

They were produced by another student team ("PROJECT: OO SYSTEM", Ariane Emmanuelle MOGUO)
and distributed in class, so they contain that team's work and personal names. For that
reason they are **not committed** to this public repository — this file registers them so
that every team member works from the same version.

| File | Size (bytes) | SHA-256 | Received |
|---|---|---|---|
| `UC_diagram.pdf` | 1081486 | `84c291551cd7933e5c3074c81f676c6da120e63bcad10dbe21e8ea08e4c473a1` | 2026-12-02 |
| `Class_Diagram.pdf` | 1288128 | `490b7fcf61e68d8c95e97ecda2653524dcd01d8ff7db1907e6af0ff98c23f575` | 2026-12-02 |
| `2-Manage_User.pdf` | 4905365 | `366d68428210daa7c4e997976e344cbd205b47d26dbb7e7143a12d96e618011e` | 2026-12-02 |

## Where the files are kept

- Team shared drive: _to be filled (link)_
- Local working copy: `docs/design/baseline/` is git-ignored, so each member can drop the
  three PDFs there without committing them.

## Checking a copy

```powershell
Get-FileHash .\UC_diagram.pdf -Algorithm SHA256
```

A different hash means a different edition of the document: stop, tell the team, and update
this table only when the whole team agrees to move to the new version.

## What each document gives us

| Document | Content | Used by |
|---|---|---|
| `UC_diagram.pdf` | Actors, UC1–UC16 catalogue, general and per-actor use-case diagrams | UML-05, UML-06, UML-07 |
| `Class_Diagram.pdf` | Class diagram, data dictionary, enumerations, associations | UML-14, UML-15, UML-16 |
| `2-Manage_User.pdf` | The template for a detailed use case: scenarios, business rules, MVC sequence diagrams, 21 HMI prototypes | UML-08 (template), all specification items |
