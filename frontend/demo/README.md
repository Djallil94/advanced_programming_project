# UI demo — Supply Chain Command Center

Static wireframes of every screen the five profiles need, derived from the use-case model in
[`docs/uml/use-cases`](../../docs/uml/use-cases). **Open `index.html` in a browser** — no
install, no build, no server, no API.

```
frontend/demo/
├── index.html              # choose a profile (5 cards)
├── login.html              # HMI-01
├── dashboard.html          # UC5  administrator home
├── users.html              # UC2  list + create form in error state (HMI-03/07/08)
├── data.html               # UC4  sites / products / batches / suppliers / transport
├── alerts.html             # UC3  alerts + rules
├── replenishment.html      # UC7  automatic proposals, FEFO batch column
├── shipments.html          # UC8  + UC9 review / UC6 adjust (modal)
├── stock.html              # UC11 + UC12 batches, update form, movements
├── deliveries.html         # UC10 receive a delivery (cold chain checks)
├── request.html            # UC13 exceptional replenishment request
├── quality.html            # UC14 cases + record an issue
├── recall.html             # UC15 three-step network-wide recall
├── supplier-orders.html    # UC16 restricted, read-only orders
└── assets/
    ├── style.css           # the design system (one file, no framework)
    └── app.js              # search filter, tabs, modal, toast — ~120 lines
```

## What works

| Interaction | Where |
|---|---|
| Search a table (filters rows live) | every list page |
| Tabs | `data.html` (sites, products, batches, suppliers, transport) |
| Modal | `users.html` (create), `shipments.html` (recommendation review) |
| Navigation per profile | sidebar; "Switch profile" returns to `index.html` |
| Toast feedback | every action button — it says what the real call would do |

Everything else is a picture: no login, no persistence, no HTTP call. Every button carries a
`data-demo="…"` message describing the behaviour the real frontend will implement.

## How it maps to the use cases

| Page | UC | Screens in the ISM design |
|---|---|---|
| `login.html` | — (gap: no UC yet, UML-21) | HMI-01 |
| `dashboard.html` | UC5 | HMI-05-01 |
| `users.html` | UC2 | HMI-03, HMI-07, HMI-08 (error state), HMI-17 |
| `data.html` | UC4 | HMI-04-01 |
| `alerts.html` | UC3 | HMI-03-01 |
| `replenishment.html` | UC7 | HMI-07-01 |
| `shipments.html` | UC8, UC9, UC6 | HMI-08-01 + recommendation dialog |
| `stock.html` | UC11, UC12 | HMI-11-02 |
| `deliveries.html` | UC10 | HMI-10-02 |
| `request.html` | UC13 | HMI-13-01 |
| `quality.html` | UC14 | HMI-14-01 |
| `recall.html` | UC15 | HMI-15-01 |
| `supplier-orders.html` | UC16 | HMI-16-01 |

The UC2 screens keep the exact ids and messages of `2-Manage_User.pdf` (for example
"First name is mandatory (E1)", "This e-mail is already used by an account (E2)"), so the
demo can be checked against the specification line by line.

## Data

All names, sites, products and batches are fictional: Pharmacie Bellecour — Lyon,
CHU Lyon Sud, DC Lyon / Frankfurt / Memphis, batches `B-2026-118` (expires 2026-12-30),
`B-2025-871` (recalled), the fictitious accounts of the ISM document (Amina Diallo,
Marc Lefèvre, Sofia Rossi, Julien Moreau, Lina Haddad). No real person or patient data.

## Relationship to the Next.js app

This folder is a **design artefact**, not the application: it exists to agree on screens,
content and states before writing React. The real app lives one level up
(`frontend/app/`, Next.js 16 + React 19 + Tailwind 4) and will consume the Spring Boot API.

When a screen is ported, keep the same structure (toolbar → table → pager, form fields and
validation messages) so the demo stays the reference for the design review, and delete it only
when the app covers the page.

## Conventions used here

- English only (course language); the multilingual interface is an optional feature.
- No component library: one stylesheet, so the demo stays portable and reviewable in a PR.
- Status colours are consistent everywhere: green = active/released/delivered,
  amber = pending/near expiry/planned, red = recalled/expired/blocked, grey = inactive.
- Tables are dense on purpose: the real users are planners and pharmacists working on lists,
  not a marketing site.

## Known gaps (deliberately not invented)

- Authentication, session expiry and role-based redirects are not modelled (no UC yet).
- Pagination numbers are static; the pager is a picture.
- Dark mode, mobile layout below 860 px and i18n are not done.
- Carrier-partner screens do not exist: the brief has five profiles, the design only has
  `Supplier` (UC16) — see UML-21 in the backlog.
