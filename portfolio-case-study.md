# Portfolio Case Study: From Research to Product Strategy

## Meta (for the agent building the portfolio)
- **Role:** Senior Product Designer, AI Agents Platform
- **Company:** Zendesk
- **Timeline:** Q1 2026 (research) → June 2026 (on-site strategy) → July-August 2026 (execution)
- **Audience:** Design leadership / hiring managers
- **Key narrative:** Solo research initiative that became the foundation for a company-wide product unification strategy. Shows the arc from exploratory research → validated journey framework → executive buy-in → active product development.
- **Tone:** Strategic, evidence-based, collaborative. Show thinking and influence, not just output.
- **Do NOT use hyphens or em dashes in the final output.**

---

## Case Study Content

### Title
Unifying two AI products into one: How journey research shaped a $X00M platform strategy

### Subtitle
Led foundational research that became the design spine for Zendesk's largest product unification initiative, converging two acquired AI products into a single admin experience serving thousands of enterprise customers.

---

### 1. Context & Challenge

**The situation:**
Zendesk had acquired multiple AI companies (Forethought, Ultimate/Unleash) and built its own AI Agents product. This left customers facing three overlapping products with different mental models, terminologies, and architectures. New customers couldn't be sold a coherent AI story. Existing customers couldn't expand without hitting walls between products.

**The business problem:**
- Two separate AI products (Forethought + Zendesk AI Agents) with conflicting architecture models
- No unified onboarding: customers were sold one product and manually migrated later
- Admin experience fragmented across 8 different product surfaces
- Multi-channel support required creating separate agents per channel (not scalable)
- Off-platform customers (Salesforce, Intercom, Freshdesk) had no self-serve path

**My role:**
I was the designer who identified this fragmentation through research, mapped the full problem space, and provided the validated framework that leadership used to scope and fund the unification initiative.

---

### 2. Research Phase: Mapping the Invisible Problem

**Approach:**
I conducted an end-to-end journey audit of the AI Agent admin experience. Not a usability study of individual screens, but a systems-level mapping of how an admin moves through the entire lifecycle: from first setup through ongoing optimization and expansion.

**Method:**
- Mapped 32 discrete steps across 5 lifecycle phases (Onboard, Configure, Monitor, Fix, Expand)
- Tracked each step across 8 product surfaces to identify where admins are forced to context-switch
- Identified pain points at every step, rated by severity and frequency
- Cross-referenced with customer support tickets, NPS verbatims, and churn data

**Key findings:**
- No readiness check before starting (admins set up agents that can't succeed)
- Fragmented entry points: 2-3 different ways to create an agent, none complete
- Naming/taxonomy chaos: the same concept called different things in different places
- Escalation configuration spans two products with no unified view
- Test-production parity gap: admins can't validate changes before they go live
- No diagnostic tool: when something breaks, admins triangulate manually across surfaces
- Expansion is guesswork: no data-driven recommendations for what to automate next
- Compounding cognitive load: every new channel/language/market multiplies the problem

**Output:**
An interactive HTML audit showing the full 32-step journey with pain points, product surface mapping, and severity ratings. This became the artifact leadership used to scope the initiative.

---

### 3. Strategy Phase: From Research to Executive Buy-In

**What happened next:**
The journey mapping was presented to design and product leadership as the foundation for a June 2026 on-site in Berlin. The goal: lock a 12-month roadmap for unifying the AI platform.

**My contribution to the on-site:**
- Low-fidelity wireframes showing what the unified admin journey could look like
- Each frame annotated with admin intent and system response
- Three entry points designed: existing Zendesk customer, existing Forethought customer, net-new off-platform buyer
- Open questions flagged (not solved) to drive productive leadership debate

**How research influenced the strategy:**
The journey mapping directly shaped three strategic decisions:

1. **"Journey-complete, not feature-complete"** became the M1 design bar. Instead of trying to reach feature parity between FT and ZD, leadership adopted the principle that every step in the journey must work, even if individual features are simpler. This came from my research showing that gaps in the journey (missing steps) hurt more than gaps in features (missing options at a step).

2. **6 key journeys were scoped** directly from my 5-phase framework: Configure first agent, Connect knowledge + actions, Author procedures, Test before go-live, Multi-channel setup, Monitor + iterate. These became the design deliverables for Phase 1.

3. **Admin Copilot positioning** shifted from "general helper" to "diagnostic co-pilot." My research showed the #1 pain point was problem identification (Step 25: no root-cause tool). This evidence led to scoping Admin Copilot as a diagnostic-first capability rather than a generic chatbot.

---

### 4. Execution Phase: Designing the Unified Experience

**The initiative (M1: Unified CX Agent):**
Following the on-site, a cross-functional team was formed to execute on the unified experience. I co-owned "Key Customer Journeys" in Phase 1, responsible for mapping how Forethought's capabilities integrate into the Zendesk journey framework.

**What I designed:**

**a) Forethought capability mapping**
Conducted a product walkthrough with FT's design team. Mapped their terminology to Zendesk's. Identified where FT fills gaps (Discover, auto-generated procedures, batch testing) vs. where the architecture conflicts (brand model, multi-agent vs. single-agent, channel approach).

**b) Multi-channel configuration model**
The biggest architectural question: how does multi-channel work when FT is channel-first and ZD is agent-first?

My design resolution:
- Agent is omnichannel by default (messaging, email, voice all enabled)
- Channel selection happens at the topic level, not the agent level
- Each procedure generates channel-specific variants (shared intent, adapted interaction)
- Testing uses a channel switcher (validate one modality at a time)
- Deployment is phased (start with one channel, expand with confidence)

This was validated in a cross-team design sync and adopted as the architectural direction for M1.

**c) Auto-serve / Discover integration**
Designed the flow for how Forethought's Discover capability (ticket analysis and topic recommendation) integrates into the onboarding journey:
- External CRM connection (Salesforce credentials)
- Background ticket ingestion (non-blocking)
- Discover surfaces pre-computed recommendations
- Per-topic channel assignment with multi-select
- Procedure generation with channel variants

**d) On-platform vs. off-platform unification**
Designed how the same onboarding flow serves both:
- Zendesk-native customers (Help Center, messaging widget, email, voice)
- Off-platform customers (Salesforce, Intercom, Freshdesk as both knowledge sources AND deployment targets)

Key insight: distinguished "channel connectors" (where the agent deploys) from "action connectors" (tools procedures use to execute). This distinction didn't exist before and was causing confusion in the team's IA work.

---

### 5. Impact & Expected Outcomes

**Direct influence on product strategy:**
- Research became the foundational artifact for a major unification initiative
- Journey framework adopted as the design bar for M1 (6 journeys, not feature lists)
- Multi-channel architecture decision resolved a weeks-long impasse between ZD and FT teams
- Channel/action connector distinction adopted into the information architecture

**Expected business outcomes (M1 targets):**
- Every new customer onboarded onto unified product (zero legacy paths)
- Time-to-value reduced: Discover surfaces automation opportunities from Day 1
- Off-platform customers gain self-serve onboarding (previously 100% sales-assisted)
- Multi-channel from creation eliminates the "start over for each channel" pattern that caused expansion churn

**Design system impact:**
- Tab-based channel configuration pattern established (reusable across identity, testing, procedures)
- Phased rollout pattern designed (multi-select with progressive disclosure)
- Shared vs. channel-specific content model (applicable beyond AI agents)

---

### 6. Reflection & Learnings

**What worked:**
- Starting with the full journey (not individual screens) revealed systemic issues that feature-level research would miss
- An interactive artifact (not a slide deck) let stakeholders explore the problem space themselves and draw their own conclusions
- Flagging questions rather than prescribing solutions at the strategy phase built trust and invited collaboration from engineering and product leadership

**What I'd do differently:**
- Involve engineering earlier in the journey mapping to surface technical constraints sooner (the brand/channel architecture debate could have been identified pre-on-site)
- Quantify the pain points with harder metrics (support ticket volume per step, time-on-task) to strengthen the business case

**The thread:**
Research exposed fragmentation → On-site used it to scope the vision → M1 is executing on it → The patterns we're establishing will propagate to ES agents, commerce agents, and future verticals. The 32-step journey mapping didn't just fix one product; it became the template for how Zendesk thinks about AI admin experiences across the entire platform.

---

## Assets to Include

1. **Journey map visualization** — the 32-step, 5-phase interactive audit (screenshot or embedded)
2. **Forethought comparison matrix** — where FT fills ZD gaps vs. where architecture conflicts
3. **Multi-channel flow prototype** — the 5-step onboarding with channel tabs, Discover topics, testing switcher, phased deploy
4. **Architecture decision artifact** — brand/agent hierarchy diagram showing the resolution
5. **Before/after** — current fragmented experience (8 surfaces) vs. unified flow (1 journey)

## Suggested Visuals

- Hero image: the journey map (zoomed out to show scale, then zoomed in to show detail)
- Process diagram: Research → On-site → M1 Brief → Execution (with my contributions highlighted at each stage)
- Side-by-side: FT architecture vs. ZD architecture vs. Unified model
- Prototype screenshots: channel config tabs, Discover recommendations with channel tags, testing channel switcher
- Outcome metrics (use projected/expected if actuals not yet available)

## Key Quotes to Source (if available)

- Any Slack/email from leadership referencing the journey mapping as foundational
- Meeting notes where the journey framework was adopted as the design bar
- Feedback from the Aug 5 design sync ("today's session was really good, much better than yesterday" type comments showing progress)

## Tags / Skills Demonstrated

- Systems thinking (journey-level, not screen-level)
- Research-to-strategy pipeline
- Cross-functional influence (design, product, engineering, acquired company teams)
- Information architecture
- Interaction design (multi-channel patterns)
- Prototyping (functional HTML)
- Workshop facilitation
- Strategic communication (executive audience)
