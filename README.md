# Supply Chain Command Center — Solvana Pharma

**Course:** ST2APR — Advanced Programming, 2026-27 (EFREI Paris)
**Project type:** joint Information Systems Modeling (ISM) + Advanced Programming project
**Deadline:** 20 January 2027, 23:59 — final repository and all deliverables

> A real-time supply chain command center for a pharmaceutical distributor: one
> trustworthy view of stock per site and per batch, a recommended way to ship every
> order, end-to-end batch traceability (including recalls), and proactive alerts.

## Team

| Member | GitHub | Role / focus |
|---|---|---|
| _to be filled_ | [@Djallil94](https://github.com/Djallil94) | |
| _to be filled_ | [@chealeanpenhchakrith](https://github.com/chealeanpenhchakrith) | |
| _to be filled_ | [@yinghui-ren](https://github.com/yinghui-ren) | |
| Yuhao Huang | [@JackyHuang75414](https://github.com/JackyHuang75414) | |
| Ding Chengfeng | [@RyotaSh](https://github.com/RyotaSh) | |


## Table of contents

- [Context](#context)
- [Scope](#scope)
- [Architecture and tech stack](#architecture-and-tech-stack)
- [Repository layout](#repository-layout)
- [Getting started](#getting-started)
- [Documentation](#documentation)
- [Deadlines](#deadlines)
- [How we work](#how-we-work)

## Context

Solvana Pharma does not manufacture medicines: it receives them from a handful of
suppliers, stores them in regional distribution centres (some temperature-controlled),
and delivers them to pharmacies, hospitals and — through an online prescription channel —
to patients. Every unit carries a batch number and an expiry date.

Today stock and orders live in a patchwork of tools and spreadsheets, online and
in-pharmacy demand are reconciled only at the end of the day, transport is decided by
phone and e-mail, and expiry dates are tracked site by site. The result: no single
trustworthy view of stock, avoidable waste, and no fast way to trace a batch when a
quality problem appears.

The Information Systems Modeling students produced the design (use cases, sequence
diagrams, class model, HMI prototypes). Our role is the **development team**: implement
that design faithfully, challenge it where it is incomplete or ambiguous, and justify
every technical choice.

## Scope

### Mandatory features

| # | Feature | Summary |
|---|---|---|
| F1 | Users, roles and access | Five profiles (Administrator, Regional Planner, Pharmacist / Site Manager, Regulatory / Quality Officer, Supplier / Carrier Partner), each restricted to its role and site or region; the Administrator manages accounts and reference data (sites, products, batches, suppliers, transport options). |
| F2 | Stock visibility | One always-current view of stock per site and per batch (quantity, expiry date, status), stock movements, plus a minimal dashboard with 3–4 indicators chosen and justified by the team. |
| F3 | Shipment management | Every order planned and followed with a recommended transport option balancing cost, delivery time and cold chain, drawing first on the stock closest to expiry; sites and suppliers can consult their orders and incoming deliveries. |
| F4 | Batch traceability and recall | Trace a batch across the whole network, list every site that received it, handle a quality issue, trigger a network-wide recall. |
| F5 | Proactive alerts | Timely notifications about low stock and batches nearing expiry, with thresholds defined and documented by the team. |
| F6 | Retiring the old tracking tool | Retire the legacy tool while proving the reports and processes that still depend on it keep working. |

### Optional features (bonus)

A bonus is awarded when a **set of 3** optional features is fully implemented. Candidates
from the brief: smart replenishment, a single shared stock pool across channels, review
and adjustment of the transport recommendation, cold-chain monitoring, AI-assisted
forecasting and a conversational assistant, environmental-footprint indicator per
shipment, simulation mode, multilingual interface, restricted external partner access.

## Architecture and tech stack

| Layer | Choice | Note |
|---|---|---|
| Backend | **Spring Boot (imposed)** | REST API with the layered architecture practised in the workshop: controller → service → repository, business rules outside the controllers. |
| Frontend | Free | Any framework or language, as long as it consumes our API. |
| Database, tooling, delivery, hosting | Free | Justify and prove the relevance and consistency of every choice — recorded in the design change log. |

Backend expectations from the course: RESTful resources with plural nouns and correct
HTTP verbs and status codes, a layered structure, centralised error handling with custom
exceptions, input validation at the entrance, no stack trace ever sent to a client, Clean
Code and S.O.L.I.D. where applicable (and an explanation where not).

## Repository layout

```
advanced_programming_project/
├── README.md            # this file
├── Report.md            # graded report (deliverable 8.1)
├── docs/
│   ├── design/          # ISM baseline provenance + mapping of the ISM package
│   ├── uml/             # UML phase: use cases, sequence, class, state, activity, HMI
│   └── architecture/    # architecture diagram and design change log
├── backend/             # Spring Boot REST API (to be scaffolded)
└── frontend/            # web client (to be scaffolded)
```

## Getting started

### Prerequisites

- JDK 21
- A local PostgreSQL server running on port `5432` (PostgreSQL 19 in this example)
- IntelliJ IDEA

### 1. Create the local database

Open SQL Shell (`psql`) and connect to the `postgres` database as your local PostgreSQL administrator. Create the application role:

```sql
CREATE ROLE solvana_app WITH LOGIN;
```

Set a password for `solvana_app`. Enter it twice when prompted.

```text
\password solvana_app
```

Create the database with `solvana_app` as its owner:

```sql
CREATE DATABASE solvana OWNER solvana_app;
```

Each developer chooses their own local password.

### 2. Configure the database connection

Create `backend/advanced_programming/.env` next to `pom.xml`:

```dotenv
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/solvana
SPRING_DATASOURCE_USERNAME=solvana_app
SPRING_DATASOURCE_PASSWORD=replace_with_your_local_password
```

Replace the placeholder with your `solvana_app` password. If PostgreSQL runs on a different port, update the URL. Git ignores `.env`, so every team member creates their own copy.

### 3. Run the backend in IntelliJ IDEA

1. Open the repository root in IntelliJ IDEA and select JDK 21 as the project SDK.
2. If the `backend` module is missing, right-click `backend/advanced_programming/pom.xml` and select **Add as Maven Project**. Wait for Maven to finish syncing.
3. Go to **Run → Edit Configurations**. Select or create a run configuration for `com.solvanapharma.supplychain.AdvancedProgrammingApplication` using the `backend` module.
4. With the EnvFile plugin, check **Enable EnvFile**, click **+**, and select `backend/advanced_programming/.env`. Without the plugin, enter the same three values under **Modify options → Environment variables** and keep the configuration local.
5. Click **Apply**, then **Run**. A successful start logs `Started AdvancedProgrammingApplication`.

If Spring Boot reports a missing data source URL, check that the active run configuration loads the `.env` next to the backend's `pom.xml`.

### Run the tests

Start PostgreSQL and set the three `SPRING_DATASOURCE_*` variables in your terminal. From the repository root in PowerShell, run:

```powershell
cd backend/advanced_programming
.\mvnw.cmd test
```

On macOS or Linux, run `./mvnw test` from the backend module. The IntelliJ EnvFile configuration applies to launches from IntelliJ, so set the variables separately when running Maven from a terminal.

## Documentation

| Document | Location |
|---|---|
| Graded report | [`Report.md`](Report.md) |
| Architecture diagram | [`docs/architecture/architecture.md`](docs/architecture/architecture.md) |
| Design change log | [`docs/architecture/design-change-log.md`](docs/architecture/design-change-log.md) |
| ISM design reference | [`docs/design/`](docs/design/) |
| UML phase — plan and conventions | [`docs/uml/README.md`](docs/uml/README.md) |
| UML phase — backlog | [`docs/uml/backlog.md`](docs/uml/backlog.md) |

## Deadlines

| Milestone | Date |
|---|---|
| Intermediate repository (solo Spring Boot workshop) | 26 November 2026, 23:59 |
| Spring Boot MCT (individual, end of S3) | announced in class |
| Final repository and all deliverables | **20 January 2027, 23:59** |
| Final defences (jury) | Session 8, schedule on Moodle |

## How we work

- **English** for interactions, documents and video.
- The repository stays **public and accessible to the teacher at all times** — he may
  check it at random, and each audit is graded.
- **Git history must show who did what**: commit under your own GitHub account, with
  small, meaningful commits and descriptive messages.
- **Everyone must be able to explain any part of the code**, not only their own.
- **No build output, no IDE folders, no real credentials** in the repository.
- **AI rules**: AI may help us learn — analysing logs and exceptions, debugging, HTML/CSS
  /JS/TS, test scenarios, explanations. It must **not** generate the project code
  (controllers, services, repositories, entities, business logic).
