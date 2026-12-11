# 001 — Founding brief: Digital Logician (brand, offers, v1 scope)

**From:** Mode A session, 2026-12-11 (operator + Claude, Engage step)
**For:** the first `digital-logician` session (Phase 0 — Planning & DDD)
**Status:** direction to explore, not decided. Andrew decides at the gate.

## The brand

- **Digital Logician** is a **new brand, separate from Rhizolabs**.
  - Rhizolabs = **app development** (products, apps).
  - Digital Logician = **IT / digital consulting** for a **few small business clients**, mostly web.
- Keep the two apart in copy, visuals, domain and positioning. Don't cross-link unless Andrew asks for it.
- About the name: "Logician" suggests reasoning and clarity, which fits a model-first method. **Domain and trademark have not been checked yet.** Do that early in Phase 0.

## Raw service list (operator's words, verbatim)

DDD · setting up dev/staging/prod environments · infrastructure as code · devops setup ·
fix legacy systems · data management · setting up simple websites · process digitization

## Proposed framing: three offers, one method

Small business owners buy results, not methods. Suggested grouping (a hypothesis to test in Phase 0):

| Offer | Covers | Client-facing promise |
|---|---|---|
| **Get online** | simple websites | A professional web presence; the entry point |
| **Stabilize** | dev/staging/prod, IaC, devops, legacy fixes | "Changes stop breaking your live site." / "Keep the old system running, then replace it safely." |
| **Digitize** | process digitization, data management | "Retire the spreadsheet / paper form." / "Your data in one place you can trust." |

- **DDD is the method, not a line item:** "we map how your business really works before we build." It's the differentiator, so present it on the site as *how we work*.

## v1 scope

- **A marketing site for the three offers.** It is the brand's front door.
- **Build it using the services it sells:** three environments (dev/staging/prod), infrastructure as code, a real deploy pipeline. Then the site itself shows the Stabilize offer working. The fullstack SDLC's Infrastructure and Staging phases are where this lands.
- **Client login is deferred, not dropped.** Model it as a later bounded context in Phase 0 (name it, sketch it), but don't build it in v1. For a few clients, shared folders and an invoicing tool cover the need on day one. Revisit when a real client asks.

## Structure across projects

- This project = the brand + site (+ eventually the client portal).
- **Each paying engagement gets its own project of the `client` type.** That type already has engagement setup, client approval gates and client-facing reports, so none of that belongs in this project.

## Open questions for Phase 0

1. Domain + trademark availability for "Digital Logician".
2. Who is the target client, specifically (industry, size, the pain they arrive with)?
3. Pricing model per offer (fixed-price packages vs retainer vs hourly).
4. Capacity: how many concurrent clients? Andrew has a long-hours constraint from another work track, so a cap may belong in the positioning ("a few clients, done properly").
5. Does the three-offer grouping hold up once tested against real target clients? It's a hypothesis, not a decision.
6. Stack + hosting for the site, and the IaC tool, chosen with the "build it using the services it sells" goal in mind.

_Suggested first move: use this brief as input to Phase 0's planning skills (ubiquitous-language, define-bounded-contexts, kano-model) before anything is scaffolded beyond the template._
