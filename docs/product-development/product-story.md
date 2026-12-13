# Product story — Digital Logician

**Status:** draft v0.2, 2026-12-13. v0.1 (2026-12-11) was drafted by Claude from
`design/pre-phase0-questions.md`. v0.2 adds Andrew's method thesis ("results that fit"). Still
waits for Andrew's full review. Terms in *italics* are glossary candidates for the UL pass.

## Statement of purpose (lead candidate, Andrew's words)

> We are the logicians. We don't overpromise and we don't underdeliver. A digital logician always
> arrives precisely at the solution they were meant to.

The wizard nod is intentional (logician → magician → wizard). The idea it carries is **precision**:
no padding and no sandbagging, just the right solution, reached deliberately.

## Who it's for (target client: a hypothesis)

Small businesses whose technology is in the way: they have no web presence, systems that break or
that nobody understands any more, or processes still run on spreadsheets and paper. The client
size is deliberately left open until real clients narrow it.

**A good-fit client** can give a clear account of how their business works, is motivated to fix
the problem, and values getting it right over getting it cheap.

**Not a fit (turn away):** clients who are *too cheap* (budget below what the work needs), *too
needy* (support demands beyond the capacity model), or *not ready* (can't or won't supply the
information needed to model their problem).

No clients are named yet. Validate this description against 3–5 real conversations.

## The problem

Small-business owners know something is wrong ("the site's embarrassing", "it broke again",
"we live in spreadsheets") but can't diagnose it, can't tell which kind of help they need, and
have usually been sold either too much or too little. The help on offer tends to be priced by
the minute, tied to one vendor, and hard to hand over to anyone else.

The deeper problem is that businesses try to *snap in* software to "go digital" while ignoring
the processes and systems underneath it. Each new tool adds more *cruft* on top of the mess: it
automates the confusion rather than removing it. What they need first is *operational
discipline*: sound processes, connected systems, and decisions made from their own data.

## The value proposition

Digital Logician **diagnoses before it builds**. The first conversation already sorts the client's
need into a clear shape: which *offer*, what *tier*, which kinds of *work*, and how to *engage*.
The client feels looked after from first contact. Then:

1. **Map:** *paid discovery* models how the business actually works (DDD as the method, not a
   line item).
2. **Build exactly what's needed:** at the right *tier*, no more and no less.
3. **Hand it over:** every solution ships with a plan and a user manual. The client owns it and
   any competent developer could take it over.
4. **Look after it:** an ongoing *subscription* or *retainer*, priced so it's better value than
   one-off help.

### The method: results that fit (Andrew, 2026-12-13)

The thesis is the **method behind every offer**, not an offer of its own, and not the headline.
It gives every engagement the same mentality: **we don't just deliver a result, we make sure the
result fits** the way the business actually works. It covers four areas of work: *process
optimization*, *workflow redesign*, *system integration*, and *data-driven operation and decision
making*.

- **Where it's sold:** *paid discovery*. The client pays for the first step: understanding the
  business and producing a plan. The offer names stay outcome-named, in the client's own words.
- **Why it opens more work:** discovery that looks under the request ("we need a CRM") finds the
  process and system issues next to it. Each one is a candidate for a scoped project or retainer
  work, and the client sees the reason for it on the plan rather than hearing it as an upsell.
- **Get online fits too:** a new business has no mess yet, so the method is to start clean and
  never add the cruft.
- **Candidate sequence (Claude's proposal, not yet agreed):** *map* (what really happens) →
  *simplify* (redesign and optimize the workflow) → *connect* (integrate the systems) →
  *measure* (decide from the data; measuring the outcome also produces the evidence).
- **It attracts partners (Andrew, 2026-12-13):** a clear point of view draws other
  professionals who already work this way, a way to grow the base beyond one person's capacity.
  Kinds to distinguish (hypothesis): *referral partners* (bookkeepers, accountants, ops
  consultants: they see the mess first), *delivery partners* (developers and specialists who
  take overflow under the shared method), *peer collaborators* (complementary practices on joint
  engagements). Partners who deliver must hold the "results that fit" bar; the plan + manual
  handoff standard is a natural test for that. **Priority (Andrew, 2026-12-13):** both kinds are
  equally welcome, but *referral partners* come first in order of business need: they bring
  clients, which the business needs before it needs overflow capacity. Delivery partners follow
  when demand passes the ~20 hrs/wk cap. Separately, an *existing client who refers* a new one
  gets a one-time *referral credit* on their next invoice, funded from the new client's
  quote contingency (see the pricing section of `design/pre-phase0-questions.md`).
- **Prior art:** Hammer, "Reengineering Work: Don't Automate, Obliterate" (HBR, 1990), and the
  idea of "paving the cowpath." The difference is scale: done hands-on for a small business, by
  someone who also builds the software and hands it over.

### The three offers (names still being decided)

| Offer | The client says… | Outcome promised |
|---|---|---|
| Get online | "I need a proper web presence." | site live; enquiries arrive; owner can edit content unaided |
| Fix legacy / *Stabilize* | "It keeps breaking." / "The person who built it left." | fewer outages; fast recovery; changes stop breaking the live system |
| Expand processes / *Digitize* | "We run on spreadsheets and paper." | process retired; hours saved; fewer lost records |

### Why a small shop is a strength

A few clients, done properly. Capacity is capped on purpose: 3–5 clients on retainer, about
20 billable hours a week. Handoff-first delivery (plan + manual, infrastructure as code) answers
the obvious worry: "what if you disappear?"

## What v1 is

- **Marketing site:** the three offers, the method ("how we work": results that fit), and the
  statement of purpose.
- **Intake (decided 2026-12-11):** the funnel's first stage. It captures the client's *need*
  (stated pain, size, *digital maturity*, *depth of need*, urgency, budget band, *readiness*) in a
  form that maps onto the four axes. Its questions are tested by hand on real conversations
  before the rules are fully encoded.
- **Built using the services it sells:** dev/staging/prod environments, IaC, a real deploy
  pipeline. The site itself demonstrates Stabilize.

**Not v1:** client login/portal (a named later context); a *partner network* (a later
context; v1 at most mentions partnering, if Andrew wants that); per-engagement delivery (each paying
engagement gets its own `client`-type project).

## Success looks like

- **For Andrew:** 3–5 retainer clients covering the bills ($4.3k–$8.7k/month base) within
  ~20 billable hours a week, alongside other ventures.
- **For the client:** the outcome promised at close is measured after handoff, and becomes
  evidence (a case study or referral) that feeds the next client.

## Open, settled later in Phase 0

Offer names · the method's name and whether map → simplify → connect → measure is its sequence ·
whether and how v1 speaks to referral partners · whether "operational discipline" is client-facing language or internal only · work-type catalog and rate bands · website types · tier definitions · retainer vs
subscription · whether prices show on the site · hosting and the client reference stacks.
