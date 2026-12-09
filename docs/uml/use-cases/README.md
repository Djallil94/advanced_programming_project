# Use-case diagrams

The six actor views of the Supply Chain Command Center, drawn from the ISM baseline
(`UC_diagram.pdf` §4 and §5). One diagram per actor, plus the general diagram that shows
all sixteen use cases at once.

| Diagram | Actors | Use cases | Matches baseline |
|---|---|---|---|
| [`general-uc.puml`](general-uc.puml) | 5 human actors | UC1–UC16 | Figure 1 (p.3) |
| [`uc-administrator.puml`](uc-administrator.puml) | Administrator | UC1, UC2, UC3, UC4, UC5 | §5.1 |
| [`uc-regional-planner.puml`](uc-regional-planner.puml) | Regional Planner | UC6, UC7, UC8, UC9 | §5.2 |
| [`uc-pharmacist.puml`](uc-pharmacist.puml) | Pharmacist / Site Manager | UC10, UC11, UC12, UC13 | §5.3 |
| [`uc-quality-officer.puml`](uc-quality-officer.puml) | Regulatory / Quality Officer | UC14, UC15 | §5.4 |
| [`uc-supplier.puml`](uc-supplier.puml) | Supplier | UC16 | §5.5 |
| [`uc-email-service.puml`](uc-email-service.puml) | E-mail Service (secondary) | UC2 | §3 (actor table) |

Rendered PNGs are in [`../export/`](../export/).

## The actors

| Actor | Type | Scope | Use cases |
|---|---|---|---|
| Administrator | primary, human | whole network, all data and users | UC1 (UC2, UC3, UC4), UC5 |
| Regional Planner | primary, human | one region | UC6, UC7, UC8 (UC9) |
| Pharmacist / Site Manager | primary, human | one site | UC10, UC11 (UC12), UC13 |
| Regulatory / Quality Officer | primary, human | whole network, quality only | UC14, UC15 |
| Supplier | primary, external, restricted | own company's orders, read-only | UC16 |
| E-mail Service | secondary, external system | sends activation and reset links | UC2 |

## What each diagram says

**Administrator** — two direct use cases: `UC1 Manage Network` and `UC5 View Dashboard`.
UC1 is abstract-like: in practice the Administrator manages users (UC2, detailed in
`2-Manage_User.pdf`), alerts (UC3) or reference data (UC4, i.e. sites, products, suppliers,
transport modes).

**Regional Planner** — works on his region: replenishment of the sites (UC7), shipments
(UC8) and the recommendations of the system, which he can review (UC9, an extension of UC8)
and adjust (UC6).

**Pharmacist / Site Manager** — works on his own site only: incoming deliveries (UC10),
stock (UC11) and an exceptional replenishment request (UC13). Managing the stock always
starts by viewing the site stock, hence the `<<include>>` to UC12.

**Regulatory / Quality Officer** — handles quality issues (UC14) and is the only profile
allowed to trigger a network-wide recall (UC15).

**Supplier** — restricted, read-only access: only the orders that concern his company
(UC16, a bonus feature of the brief).

**E-mail Service** — a secondary, external actor. It never appears alone: UC2 includes
sending the activation link (72 h) and the password-reset link (24 h) through it.

## The relations

- **Generalization** — `UC2`, `UC3` and `UC4` are specialisations of `UC1 Manage Network`
  (hollow triangle pointing to the parent). The Administrator reaches them through UC1.
- **`<<extend>>`** — `UC9 Review System Recommendation` extends `UC8 Manage Shipment`: it only
  happens when the system has proposed an option.
- **`<<include>>`** — `UC11 Manage Stock` always includes `UC12 View Site Stock`;
  `UC2` includes sending the activation or reset e-mail (E-mail Service).

## Rendering

```powershell
# once
java -jar plantuml.jar -tpng -charset UTF-8 -o ..\export uc-*.puml general-uc.puml
```

Or open the folder in an IDE with the PlantUML plugin — every file is self-contained.

## Open points (to settle, not to invent)

These are recorded in [`../backlog.md`](../backlog.md) as UML-21 and go to the design change
log, not into the diagrams silently:

1. The brief lists five profiles, the fifth being **Supplier / Carrier Partner**; the design
   only has `Supplier` (UC16) and the `PARTNER` enum value has no use case.
2. No use case covers **authentication** (login, self-service reset) although the HMI-01
   prototype shows a *Forgot your password?* link.
3. The brief's mandatory feature **F6 (retiring the old tracking tool)** has no use case.
4. Optional features that would add use cases: cold-chain monitoring, shared stock pool
   across channels, simulation mode.
