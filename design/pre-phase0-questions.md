# Pre-Phase-0 questions — working notes

Started 2026-12-11. Open questions from the founding brief
(`.workbench/designer/current/digital-logician-001-founding-brief.md`), worked through with Andrew
before Phase 0. Answers here are **inputs to Phase 0, not decisions** unless marked *decided*.

## 1. Target client

- **Status:** speculative. No named businesses yet.
- **Size:** undecided, on purpose. The breadth of the service list and the general three-offer
  framing are meant to cover a range of sizes until real clients narrow it.
- **Offer names, in Andrew's words:** *get online · fix legacy · expand processes*. These differ
  from the brief's *Get online / Stabilize / Digitize*. Settle the naming under question 4.
- **Turn away:**
  - **too cheap:** budget below what the work needs
  - **too needy:** support or availability demands beyond the capacity model
  - **not organized or motivated:** can't or won't give the information needed to model and solve
    their problem. This conflicts directly with a DDD method that depends on discovery.
- **Implication for Phase 0:** keep the target client as a hypothesis in the product story, and
  revise it from the first real conversations. "Turn away" criteria can become a qualification
  step (an anti-persona).

## 2. Pricing model

- **Paid discovery:** *agreed in principle*. It's the front door for anything beyond a
  well-defined website: DDD sold as a fixed-price first step that produces a written plan and quote.
  It also filters the "too cheap" and "not organized" clients.
- **Price display on the site:** open. Ranges ("from $X") or "contact us".
- **Hourly floor:** $50–$100, depending on the type of work. The scope is *digital*, not just
  web: for example, editing a config file to personalize a software tool counts as billable work.
  → **Andrew wants the work types defined exhaustively**, a catalog of work types with a rate band
  for each. This is a Phase 0 artifact. Its terms belong in the glossary.
- **Fixed price only where scope is well defined:**
  - A website gets a set price only after **website types** are defined.
  - Websites have to be clearly distinguished from **web apps** and from **process
    digitization**.
  - Process digitization may get its own fixed-price model, based on a separate defined model.
- **Retainer = the goal.** It's the most appealing model, but it requires trust and a
  relationship, so it can't be the opening offer. Implied shape: discovery and fixed-scope work
  are how a client relationship *starts*, and a retainer is where it *settles*.

## 3. Capacity

- **Target:** 3–5 clients on retainer, about **20 hrs/week** in total. That's enough to pay the
  bills, and it's the goal of the whole venture. It fits alongside the film work's hours
  constraint.
- **Rough arithmetic:** 20 hrs/wk ≈ 87 hrs/month. At $50–$100/hr that's ≈ $4.3k–$8.7k/month in
  total, or ≈ 17–29 hrs/month per client with 3–5 clients. These are illustrations, not figures
  Andrew has given.
- **Positioning angle (from the brief):** "a few clients, done properly". The small cap is a
  feature, not a limitation.

- **Confirmed 2026-12-11:** $4.3k–$8.7k/month covers the bills. It's a *workable base*, not a
  ceiling, and Andrew will likely pursue other ventures alongside it. Keep the 20-hr cap honest:
  billable ≠ total hours.

## 4. Does the three-offer grouping hold?

- **Problem types vs. engagement path:** the offers (*what the problem is*) and the funnel (*how a
  client engages*: entry → paid discovery → scoped project → retainer) answer different questions.
  Both can appear on the site.
- **Naming:** *marinating*. The choice is *Get online / Fix legacy / Expand processes* (Andrew's)
  or *Get online / Stabilize / Digitize* (the brief's). Andrew's take: "in some ways, it's the same
  thing at different abstracted dimensions." Revisit during ubiquitous-language in Phase 0.
- **Light web apps are in scope**, mostly as process digitization or service integration.
  Rhizolabs is **not a for-hire business** (as of 2026-12) but the creative wing, so there's no
  brand conflict over client web work.
- **Small one-off tasks:** leaning towards accepting one-offs at a **higher rate**, with a
  retainer/subscription offered as the better-value path. That makes one-offs a natural route
  into retainers.
  → Phase 0 needs to define **retainer** (reserved hours) vs **subscription** (a defined bundle,
  e.g. hosting + upkeep + N small requests) as distinct terms, or pick one.

## 5. Stack, hosting, IaC

**These are two separate decisions.** The first draft of this section mixed them up.

### 5a. This marketing site's own stack

- The scaffold (Next.js 14 + TypeScript + Postgres + Zod + Vitest) is the **site's** stack, not an
  indication of what's offered to clients. Andrew: "a solid start."
- **Hosting** for the site (Vercel / Cloudflare / AWS / VPS + Docker) is still open. Choose it
  *after* the offering is defined, so the site can run on the same reference stack it sells.

### 5b. The offering's reference stacks (for client work)

- **Deferred until the offering is defined more firmly in Phase 0.** Don't commit before that.
- **Tiers of complexity and heft:** *wanted*. Each tier gets a defined "optimal machine" (a
  Docker-based reference setup), one for websites and one for process digitization / web apps.
- **Database varies by tier:** Postgres, Mongo, or something lighter (e.g. SQLite) where it fits.
- **IaC tool:** Pulumi or Terraform (Andrew is familiar with both).
- **Handoff requirement:** *wanted for every tier*. Each option must be able to be handed off with
  a **plan and a user manual**.
- → **Define what IaC means in business terms** (the client-facing interface points), not just as
  tooling. Phase 0 / glossary.

---

# Framing model (draft, input to the ubiquitous-language pass)

Andrew's direction: the work-type catalog, website types, tiers and IaC-in-business-terms get
**fully sorted in the UL pass**, but Phase 0 should start from a framed model. This is that frame.
Every name and number below is a **placeholder** for UL to confirm, rename or discard.

## The core idea: four independent axes

"Same thing at different abstracted dimensions" → don't force one list. A piece of work is
described along four axes that vary independently:

| Axis | Answers | Values (draft) |
|---|---|---|
| **Offer** | What problem does the client have? | Get online · Fix legacy / Stabilize · Expand processes / Digitize |
| **Tier** | How big and complex is the thing? | T0 Managed · T1 Static · T2 Small dynamic · T3 Application |
| **Work type** | What activity am I billing for? | the catalog (below), each with a rate band |
| **Engagement** | How is the client buying? | One-off · Paid discovery · Scoped project · Subscription · Retainer |

Example: "Fix the booking form on a bakery's site" = *Stabilize × T2 × Integration × One-off*.
Example: "Replace the paper intake form" = *Digitize × T0 or T3 × Discovery → Build × Project → Subscription*.

These axes are also candidate **bounded contexts**: *Catalog* (offers, tiers, work types),
*Engagement* (how a client buys and moves along the path), *Delivery* (reference machines,
handoff packs).

## Website vs web app vs process digitization: boundary rules

| Thing | Rule of thumb | Boundary signal |
|---|---|---|
| **Website** | *presents*: tells visitors about the business | No business data that people act on afterwards |
| **Web app** | *does work*: users, state, workflows | Stores records that staff or customers act on |
| **Process digitization** | *replaces a business process* | Measured by the process retired, not the software built. **May involve no code**, e.g. configuring existing SaaS tools ("digital, not web") |

A contact form that sends an email = website. A form that creates a record someone triages =
web app territory.

## Website types (within Get online)

| Type | What it is | Typical tier |
|---|---|---|
| **W1 Brochure** | 1–5 pages, static, no owner editing | T1 |
| **W2 Content-managed** | Owner edits pages or posts (CMS/blog) | T1–T2 |
| **W3 Transactional** | Booking, payments or e-commerce through a **hosted service** (embedded, not built) | T0–T2 |

Fixed prices apply to defined website types only. Anything past W3 is a web app → discovery.

## Tiers = reference machines

Each tier is a defined "optimal machine" with a known environment count, IaC depth and handoff
pack.

| Tier | Reference machine | Data | Environments | IaC depth | Handoff pack |
|---|---|---|---|---|---|
| **T0 Managed** | SaaS / hosted tools, configured | the vendor's | 1 | L0: documented manual setup | user manual + account map |
| **T1 Static** | static build on CDN | none | prod + preview | L1: config in repo | + rebuild steps |
| **T2 Small dynamic** | one container on a VPS | SQLite / light | staging + prod | L2: full IaC, Pulumi/Terraform | + runbook, backups |
| **T3 Application** | containers, managed DB | Postgres / Mongo | dev + staging + prod | L3: IaC + deploy pipeline + monitoring | + architecture doc, recovery drill |

**Every tier hands off with a plan and a user manual.** The pack grows with the tier.

## IaC in business terms: interface points

The client never buys "IaC". They buy these, in amounts that grow with the tier:

| Interface point | Client-facing promise | From tier |
|---|---|---|
| **Handoff** | Anyone competent can take over; you're not locked to me | T0 |
| **Cost visibility** | A known list of parts with known monthly costs | T0 |
| **Rebuild** | If it dies, we rebuild it exactly, in hours | T1 |
| **Test copy** | Changes are tried on a copy before going live | T2 |
| **History** | Every change is recorded: who, what, when | T2 |
| **Recovery** | Backups that have actually been restored once | T2 |

IaC depth levels: **L0** documented manual setup → **L1** config in repo → **L2** full IaC →
**L3** IaC + pipeline + monitoring.

## Work-type catalog (seed list for "define exhaustively")

Rate bands sit inside Andrew's $50–$100 floor. Band names and amounts are placeholders.

| Band | Rate (placeholder) | Work types |
|---|---|---|
| **A: Routine** | ~$50/hr | content edits · account/tool setup · config personalization · email/DNS fixes · user training |
| **B: Build** | ~$75/hr | site build · integrations (forms, booking, payments) · data cleanup/migration · automation scripts |
| **C: Expert** | ~$100/hr | discovery/domain modelling · legacy rescue · infrastructure/IaC · architecture · security review |

- **One-off premium:** one-off rate = band rate + a premium (e.g. +25–50%, to decide).
  Subscription/retainer = band rate or a discount on it. The gap is the reason to convert.
- **Referral discount (Andrew, 2026-12-13):** quotes carry a percentage on top of the base
  estimate from the start (the *contingency*, amount to decide). The discount goes to the
  **existing client who refers** a new one (corrected 2026-12-13: not to the referred client). It
  is a **one-time credit**: **funded from the new client's quote contingency**, and **applied to
  the referrer's next invoice** (decided 2026-12-13). The referral pays for its own reward, and
  the band rate is never cut. Open: the trigger that earns the credit (the new client signs, or
  pays a first invoice); its size (a fixed amount, or a % of the new quote, capped at its
  contingency); what referral *partners* (non-clients) get, if anything; whether quotes show the
  contingency.
- **Retainer** = reserved hours per month. **Subscription** = a defined bundle per tier (e.g. T2
  hosting + upkeep + N Band-A requests). Both might exist; UL decides.

## For the UL pass to settle

1. Final offer names (marinating).
2. Whether the four axes hold, or two of them collapse.
3. Tier boundaries and names, and whether T0 is a tier or a separate path.
4. The exhaustive work-type list and the band assignment for each item.
5. One-off premium, and subscription bundles per tier.
6. Price display on the site: "from $X" vs "contact us".

---

# The engagement funnel as a system (added 2026-12-11)

Andrew: the four axes plus their assignment rules are the base of a **sales funnel that starts at
first engagement**. It should make the customer feel taken care of from the first touch, guide
Andrew to the best help, close the sale, and connect to **outcomes**: "living veins from start to
finish". He calls this system very important to build.

## Reframe: the funnel may be the core domain

In DDD terms, the **core domain** is the part that differentiates the business. For Digital
Logician that is plausibly **diagnosing a need and matching it to the right solution**, not the
website. On that reading, the marketing site is the funnel's front end.
→ **Decided 2026-12-11 (Andrew): intake is in v1.** The v1 site = marketing pages + an intake that
captures the funnel's inputs. This expands the founding brief's "marketing site only" scope. The
concierge pass (below) still runs: the intake questions should be tested by hand before the
rules are fully encoded.

## Inputs → rules → outputs

The four axes describe the *solution*. The funnel needs a matching description of the *need*:

| Inputs: the client and their need (draft) | Rules | Outputs: the four axes |
|---|---|---|
| Stated pain, in their words | turn-away rules | Offer |
| Business size / headcount | boundary rules (site / app / PD) | Tier |
| **Digital maturity**: what they run today | tier rules | Work types |
| **Depth of need**: cosmetic → broken → blocking the business | engagement rules | Engagement mode |
| Urgency | | |
| Budget band | | |
| **Readiness**: organized, motivated, can supply information | | |

"Depth of need" and "readiness" are new dimensions. Readiness formalizes the "not organized or
motivated" turn-away rule. The rules are deterministic → a pure function in code (functional
core), testable without mocks.

## The vein: need to outcome, traced end to end

```
Need ─► Diagnosis ─► Recommendation ─► Engagement ─► Delivery ─► Handoff ─► Outcome ─► Evidence
 ▲                                                                                       │
 └────────────── case studies, referrals, retainer renewals feed the next client ◄───────┘
```

Every stage carries the same identifiers (offer, tier, work types), so an outcome can be traced
back to the need that started it.

## Funnel stages (draft), each needing an entry/exit rule and the customer's feeling

| Stage | Customer feels | Andrew's job | Exit when |
|---|---|---|---|
| Discover | "this might be for me" | content that names their pain | they reach out or self-assess |
| Self-assess / intake | "they already get my problem" | questions that map to inputs | intake submitted |
| First conversation | "someone is on it" | confirm diagnosis; apply turn-away rules | qualified or politely declined |
| Paid discovery | "they understand my business" | model the domain; produce plan + quote | proposal delivered |
| Proposal / close | "I know exactly what I'm buying" | axes → scope, price, outcome promised | signed |
| Delivery | "progress I can see" | build at the agreed tier | delivered |
| Handoff | "I own this and can use it" | plan + user manual | accepted |
| Care | "looked after, not billed by the minute" | subscription / retainer | renewal or graceful exit |
| Evidence | "proud to recommend them" | measure outcome; case study | outcome recorded |

Per-engagement delivery work (from the proposal onward) lives in a **separate `client`-type
project** for each engagement. This project owns the funnel up to and including close, plus the
catalog and the evidence loop.

## Outcomes: defined per offer, promised at close, measured after handoff

| Offer | Example outcome measures (draft) |
|---|---|
| Get online | site live; enquiries per month; owner can edit content unaided |
| Stabilize | incidents/outages before vs after; time to recover; deploys without breakage |
| Digitize | process retired; hours saved per week; errors / lost records before vs after |

## Validate before encoding

Clients are still speculative. Before the funnel becomes software, run it **by hand** (a
"concierge" pass): a written intake + the rules on paper, used on 3–5 real conversations (even
friendly or informal ones). Encode the rules that survive.

## Trademark check (2026-12-11, web search, not legal advice)

- **No exact "Digital Logician" mark** found in the web-indexed USPTO records (Justia), and no
  company operating under the name.
- **Nearby marks:**
  - DIGITAL-LOGIC (×2) and DIGITALOGICS: all *cancelled* (§8).
  - DigitaLogic, Inc.: live, but data-communications services.
  - "DI LOGIC": new application, filed 2026-11-05.
  - Similar-named firms: Digital Logic Tech (Pakistan, marketing), Dr. Logic (Mac IT support).
- **Read:** no blocking conflict seen. Indexed results lag the live register, so confirm on the
  USPTO trademark search (tmsearch.uspto.gov) before printing a logo or filing. Filing
  (Class 42, IT services; maybe Class 35) is Andrew's call, and belongs in Phase 13 (Legal).

---

# Positioning / copy candidates (2026-12-11)

**Andrew's draft:**
> we are the logicians we dont over promise and we dont under deliver. a digital logician always
> arrive precisely at the solution they were meant to

**The idea worth keeping is precision**: neither padding nor sandbagging, but arriving exactly at
the right solution. It's a rejection of the "under-promise, over-deliver" game, and the
diagnosis funnel is what makes the promise credible.

**Review notes (Claude):**
- "We don't over promise / under deliver" reads as a common phrase. The twist (precision instead
  of padding) needs to be said outright to stand out.
- The last line echoes a famous fantasy-wizard line ("arrives precisely when he means to"). It's
  charming as a voice note (About page, footer), but too borrowed to carry the main tagline.
- "The solution they were meant to" centres the logician. Small-business copy lands better when
  it centres the client's problem ("the solution *you* need").
- "We" vs "I": with 3–5 clients, a one-person voice can *be* the "a few clients, done properly"
  positioning. Decide deliberately.
- Grammar: "always arrive**s**".

**Candidate lines (placeholders for Andrew to react to):**
- Tagline: *Precisely the solution you need.*
- Tagline: *No overpromising. No underdelivering. Just the right answer.*
- Method line: *We map how your business really works, then build exactly what it needs.*
- Positioning statement: *For small businesses whose technology is holding them back, Digital
  Logician maps how the business actually works, builds exactly what it needs (no more, no less)
  and hands it over with a plan and a manual, so you own it.*
- Voice / easter egg: *A logician is never early or late. They arrive precisely at the answer.*

**Andrew's call (2026-12-11):** the wizard nod is **intentional**. Logician → magician → wizard.
He likes the statement's imperfection: "it corrals the idea well and is charming enough to carry."
→ The draft line (lightly cleaned only as Andrew approves) is the **lead candidate** for the
statement of purpose / headline copy. The candidate lines above are alternates, not replacements.
- **Logo idea:** a wizard in a wizard hat. Exploratory ("we'll see").
- **Guardrail:** keep it an *allusion*. Don't name the character, quote the line verbatim, or use
  film/book imagery. A generic wizard is free to use; the franchise's names and art are
  trademarked and actively enforced.

Status: lead candidate chosen. Final wording is settled in the product story.

## Session note — 2026-12-13

Phase 0 work: product story → v0.2 (method thesis "results that fit", partners, referral-first).
Referral credit mechanics are decided and recorded under the rate bands above; its trigger and
size are deferred to the pricing pass (listed in `TODO.md`).
