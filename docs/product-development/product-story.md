# Product story — Digital Logician

**Status:** draft v0.1, 2026-12-11. Claude drafted it from `design/pre-phase0-questions.md`; it
waits for Andrew's review. Terms in *italics* are glossary candidates for the UL pass.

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

- **Marketing site:** the three offers, the method ("how we work"), and the statement of purpose.
- **Intake (decided 2026-12-11):** the funnel's first stage. It captures the client's *need*
  (stated pain, size, *digital maturity*, *depth of need*, urgency, budget band, *readiness*) in a
  form that maps onto the four axes. Its questions are tested by hand on real conversations
  before the rules are fully encoded.
- **Built using the services it sells:** dev/staging/prod environments, IaC, a real deploy
  pipeline. The site itself demonstrates Stabilize.

**Not v1:** client login/portal (a named later context); per-engagement delivery (each paying
engagement gets its own `client`-type project).

## Success looks like

- **For Andrew:** 3–5 retainer clients covering the bills ($4.3k–$8.7k/month base) within
  ~20 billable hours a week, alongside other ventures.
- **For the client:** the outcome promised at close is measured after handoff, and becomes
  evidence (a case study or referral) that feeds the next client.

## Open, settled later in Phase 0

Offer names · work-type catalog and rate bands · website types · tier definitions · retainer vs
subscription · whether prices show on the site · hosting and the client reference stacks.
