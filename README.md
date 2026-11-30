# Nalico 
<small>by sandeco</small>

**Turn legacy systems into executable specifications for AI agents.**

> 📄 **Paper:** [Reversa: A Reverse Documentation Engineering Framework for Converting Legacy Software into Operational Specifications for AI Agents](https://arxiv.org/abs/2605.18684) — Macedo & da Costa, May 2026.

[![Paper original do Reversa](docs/img/nalico-paper.png)](https://arxiv.org/abs/2605.18684)

[![English Docs](https://img.shields.io/badge/DOCS-English-009c3b?style=for-the-badge&logo=material-for-mkdocs&logoColor=white&labelColor=2d2d2d)](https://github.com/RicardoNunes78/nalico_fwk_sdd_aici/tree/main/Badges)<br>
[![Português Docs](https://img.shields.io/badge/DOCS-Portugu%C3%AAs-ffcc00?style=for-the-badge&logo=material-for-mkdocs&logoColor=black&labelColor=2d2d2d)](https://github.com/RicardoNunes78/nalico_fwk_sdd_aici/tree/main/Badges)<br>
[![Español Docs](https://img.shields.io/badge/DOCS-Espa%C3%B1ol-c60b1e?style=for-the-badge&logo=material-for-mkdocs&logoColor=white&labelColor=2d2d2d)](https://github.com/RicardoNunes78/nalico_fwk_sdd_aici/tree/main/Badges)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Nalico is a specification reverse-engineering framework. Install it inside a legacy project and it coordinates a team of specialized AI agents to analyze the existing code and generate complete, traceable specifications ready for use by any coding agent.

---

![Nalico installer](docs/img/nalico-installer.png)

---

## Why Nalico exists

Software development stems from the human capacity to transform ideas, needs, and business knowledge into technological solutions. Traditional software engineering concepts—such as requirements, business rules, process modeling, architectural patterns, and integration contracts—remain fundamental, regardless of the technologies employed in their implementation.

Artificial Intelligence agents are ushering in a new era in software engineering, significantly expanding the ability to create, implement, and evolve solutions. However, to operate with precision, autonomy, and security, these agents require structured specifications, well-defined contexts, and consistent guidelines.

**NALICO acts as a bridge between the human conception of software and the execution capabilities of Artificial Intelligence agents.**

The framework transforms ideas, requirements, domain knowledge, business rules, data models, operational workflows, and architectural decisions into structured, executable, and traceable specifications—ready to guide software development agents.

Its approach establishes a connection between traditional software engineering foundations and new AI-driven development paradigms, such as Spec-Driven Development (SDD), Context Engineering, and Agentic AI.

Going far beyond the mere production of descriptive documentation, NALICO establishes operational contracts that steer the creation and evolution of systems, ensuring greater architectural consistency, predictability, governance, and alignment with business objectives.

The purpose of NALICO is not to replace traditional software engineering, but to enhance it—transforming the human ability to conceive solutions into an AI-assisted capacity to bring them to fruition.

---

## Installation

In the root of the legacy project:

```bash
npx nalico install
```

The installer will:
1. Detect the AI engines present in the environment (Claude Code, Codex, Cursor, etc.)
2. Ask which agents to install — all selected by default
3. Collect project name, language, and preferences
4. Copy agents to `.agents/skills/` (and `.claude/skills/` for Claude Code)
5. Create the engine entry file (`CLAUDE.md`, `AGENTS.md`, etc.)
6. Create the `.nalico/` structure with state, configuration, and plan
7. Generate SHA-256 manifest for safe updates

> Nalico **never deletes or modifies** existing files in your project.
> Agents write only to `.nalico/` and the output folder (`_nalico_sdd/` by default).

**Requirements:** Node.js 18+ and **Docker Desktop** installed and running locally. Every project runs with Docker (Docker First): the first deliverable is a Hello World in three environments (dev, uat and prd).

---

> [!IMPORTANT]
> ### 🔒 Guaranteed immutability of the legacy project
>
> The installer only creates new files (`CLAUDE.md`, `AGENTS.md`, `.agents/skills/`, etc.) and **never modifies or deletes any existing file** in your project. During analysis, agents operate under a strict and inviolable directive: **all writes are restricted to `.nalico/` and `_nalico_sdd/`** — no other file in your project is touched.

> [!CAUTION]
> ### 💾 Back up your project before starting
>
> Although Nalico never modifies your files, AI agents can make mistakes. **We strongly recommend:**
>
> 1. **Version the project in Git** — make sure all files are committed before starting the analysis
> 2. **Have the repository on GitHub** (or GitLab, Bitbucket) — so you have a safe remote copy
> 3. **Make a local copy of the folder** — a simple `cp -r my-project my-project-backup` protects against any unexpected event
>
> If something unexpected happens during analysis, you can restore the original state with `git restore .` or from the backup copy.

> [!WARNING]
> 🔑 **Nalico does not request, store, or transmit API keys from any LLM service.** All intelligence is delegated to the AI agent already present in your environment (Claude Code, Codex, Cursor, etc.) — no external authentication dependencies.

---

## How to use

After installation, open the project in the AI agent and activate Nalico:

```
/nalico
```

For engines without slash command support (like Codex):

```
nalico
```

Nalico will introduce itself, create a personalized exploration plan, and coordinate the entire analysis. Progress is saved in `.nalico/state.json` at each checkpoint — if the session is interrupted, just type `nalico` to resume where you left off.

For other workflows, use the matching entry command:

| Goal | Command |
|------|---------|
| Analyze an existing legacy and produce specs | `/nalico` |
| Run the same analysis end to end, without intermediate stops | `/nalico-autonomous` |
| Start a brand new project from a one-line idea | `/nalico-new` (add `expresso` to go all the way to code) |
| Create per-feature specs with numbered business rules, through an interview | `/nalico-specs` |
| Evolve the system one feature at a time, from spec to code | `/nalico-forward` |
| Implement a queue of features (e.g. features 10 to 20) end to end, without stops | `/nalico-forward-autonomous` |
| Add a short amendment to the feature you just delivered | `/nalico-add` |
| Converge a delivered feature back into the extraction | `/nalico-sync` |
| Rebuild the legacy on a modern stack | `/nalico-migrate` |
| Render the extracted knowledge as an HTML mini-site | `/nalico-docs` |
| Track and fix defects with causal traceability | `/nalico-debugger`, `/nalico-debugger-fix` |
| Price your software or a feature: sale model, billing profile, size and three scenarios | `/nalico-pricing` |
| Design, critique, audit or polish a frontend interface (Impeccable) | `/impeccable` |

Each orchestrator pauses between agents and asks for `CONTINUAR` before advancing, so you stay in control of every step.

### Unattended runs

Three commands concentrate every question in a **single interview at the start** and then run without stopping, for sessions where nobody is watching the terminal (Claude Code YOLO mode or equivalent):

- `/nalico-autonomous` — the full Discovery pipeline, same agents and same checkpoints as `/nalico`.
- `/nalico-specs` — interview that writes one spec per feature in `_nalico_sdd/specs/`, with numbered business rules (`RN-NN-NNN`) and an execution order. `/nalico-new` delegates its specs stage to it.
- `/nalico-new expresso "<your idea>"` — greenfield from the idea all the way to implemented code, chaining into the forward cycle after the specs.
- `/nalico-forward-autonomous` (new in 1.3.4): the forward cycle over a queue of features, from requirements to sync, one feature after another. It is the one to use with `/goal`, e.g. `/goal run /nalico-forward-autonomous on features 10 to 20, use the defaults`. It writes project code only through the coding phase and only where `.nalico/nalico-config.json` allows; with the policy blocked it stops before starting.

The first two keep the non-destructive rule intact: writes stay inside `.nalico/` and the output folders, and no destructive or outward-facing command (delete, `git push`, publish, install) is ever run on its own. `/nalico-forward-autonomous` is the exception by design: its coding phase edits project code, only where `.nalico/nalico-config.json` allows, and runs the builds, tests and installs that `actions.md` explicitly asks for. Doubts that come up along the way are recorded with the 🟡 seal instead of interrupting the flow.

---

## How it works

The Discovery pipeline (`/nalico`) is the heart of the framework: a 5-phase sequence orchestrated by the **Nalico** agent.

```
Reconnaissance  Excavation  Interpretation  Generation  Review
    Scout       Archaeologist  Detective      Writer    Reviewer
                                Architect
```

Independent agents (run at any phase): **Visor**, **Data Master**, **Design System**, **Soul Extractor**, **Reconstructor**.

Once the specs exist, you can move forward in three directions, depending on the goal:

```
Discovery (/nalico)
        │
        ├── /nalico-forward    Evolve the system from specs to code
        ├── /nalico-migrate    Rebuild the legacy on a modern stack
        └── /nalico-docs       Render specs as an HTML mini-site
```

For a **greenfield** project (no legacy to extract), start with `/nalico-new` instead. It walks from a one-line idea to SDD specs and then hands off to `/nalico-forward`.

---

## Agents

Nalico organizes its agents in **eleven specialized Teams**. The Discovery Team (Nalico Agents Core) and the Bug Agents are always installed; seven Teams are pre-checked in the installer and Translators are opt-in.

| Team | Purpose | Entry command |
|------|---------|---------------|
| **Nalico Agents Core** (Discovery) | Analyze the existing legacy and produce specs | `/nalico` |
| **Ideation Agents** | Clarify a raw idea before any development artifact exists, in greenfield or legacy | `/nalico-brainstorm` |
| **Code New Project Agents** | Start a new project (greenfield) from a one-line idea and produce specs | `/nalico-new` |
| **Code Forward Agents** | Evolve the system from specs to running code, one feature at a time | `/nalico-forward` |
| **Migration Agents** | Turn legacy specs into a rebuild plan for a modern stack | `/nalico-migrate` |
| **Pricing and Size Agents** | Decide how to sell, then price the product or each feature on top of the specs | `/nalico-pricing` |
| **Front-end Team** (Impeccable) | Design, critique, audit and polish frontend interfaces with 24 design commands | `/impeccable` |
| **Documentation Team** | Render the extracted knowledge as a self-contained HTML mini-site | `/nalico-docs` |
| **Bug Agents** | Track, debate and fix defects with causal traceability to the specs | `/nalico-debugger` |
| **Code Quality Agents** | Improve existing code without changing behavior: refactor, optimize, standardize, prune dead code | `/nalico-refactor` |

### Discovery Team, required

These run the main `/nalico` pipeline.

| Agent | Role |
|-------|------|
| **Nalico** | Central orchestrator. Coordinates all agents, saves checkpoints, guides the user |
| **Scout** | Maps the surface: folder structure, languages, frameworks, dependencies, entry points |
| **Archaeologist** | Deep module-by-module analysis: algorithms, control flows, data structures |
| **Detective** | Extracts implicit business knowledge: rules, retroactive ADRs, state machines, permissions |
| **Architect** | Synthesizes everything into C4 diagrams, full ERD, integration map, and technical debt |
| **Writer** | Generates specifications as operational contracts with code traceability |

### Discovery Team, optional (installed by default)

| Agent | Role |
|-------|------|
| **Reviewer** | Reviews specs, finds inconsistencies, and validates gaps with the user |
| **Visor** | Documents the interface from screenshots, without needing the system to be running |
| **Data Master** | Complete database analysis: DDL, migrations, ORM, ERD, triggers, procedures |
| **Design System** | Extracts design tokens: colors, typography, spacing, themes, and components |
| **Soul Extractor** | Produces a single executive Spec (`soul.md`) with purpose, core entities and founding decisions, useful right after Scout |
| **Agents Help** | Explains every Nalico agent with analogies, useful for newcomers |
| **Reconstructor** | Generates a bottom-up reconstruction plan from the specs and implements one task at a time, preserving tokens. Activation: `/nalico-reconstructor` |
| **Autonomous** | Runs the same sequence as `/nalico` end to end, with a single interview at the start and no intermediate stops. Activation: `/nalico-autonomous` |

### Ideation Agents (before anything is built)

For the moment when the idea is still raw. Works in **both** scenarios: greenfield, and evolution of an existing legacy. Activate with `/nalico-brainstorm` and the orchestrator drives the pipeline `Framer → Explorer → Challenger → Arbiter → Pre-Spec`, with a `CONTINUAR` checkpoint between agents. Nothing here produces code.

Artifacts live in one folder per session: `_nalico_sdd/brainstorms/<NNN>-<short-name>/`. The active session is tracked in `.nalico/active-ideation.json`. Final handoff goes to `/nalico-new` in greenfield, `/nalico-requirements` in legacy, or `/nalico-migrate` when the intent is a rebuild.

| Agent | Role |
|-------|------|
| **Nalico Brainstorm** | Orchestrator. Detects greenfield vs legacy, opens the session folder, routes by physical stage. Writes no pipeline artifact itself |
| **Framer** | Separates problem from solution and refuses to let a solution pass as a problem. Produces `framing.md` with the job to be done and the cost of doing nothing |
| **Explorer** | Opens 3 to 5 materially distinct paths, always including "do not build" and "use something off the shelf". Forbidden from recommending. Produces `options.md` |
| **Challenger** | Premortem, the assumption that kills each option, the cheap test for it, and the hidden cost in the legacy. Adversarial by design. Produces `risks.md` |
| **Arbiter** | Scores the options against the risks and recommends one with an explicit trade-off. The choice stays human, and a divergence from the recommendation is recorded as such. Produces `decision.md` |
| **Pre-Spec** | Turns the decision into the minimum package the next pipeline needs: minimum scope, non-goals, done criterion, open `[DOUBT]` markers. Writes no requirements and no architecture. Produces `pre-spec.md` |

### Code New Project Agents (greenfield)

For projects that do not exist yet. Activate with `/nalico-new` and the orchestrator drives the pipeline `Ideator → Researcher → Drafter → Specs`, with a `CONTINUAR` checkpoint between agents. Final handoff suggests `/nalico-forward` to take the specs to code.

The orchestrator has **two modes**. In *guided* mode (default) it stops at every agent and ends at the specs. In *express* mode (`/nalico-new expresso "<your idea>"`) every question is concentrated in one interview at the start and, after `INICIAR`, the pipeline runs straight through the specs and into the forward cycle (`requirements → plan → to-do → coding`) until the code is on disk.

| Agent | Role |
|-------|------|
| **Nalico New** | Orchestrator. Reads the initial brief, walks the pipeline, saves `newproject_progress` in `state.json` |
| **Ideator** | Structured brainstorm with 6 divergent questions (root problem, value, alternatives, audience, success metrics, dangerous assumptions). Produces `_nalico_sdd/ideation.md` |
| **Researcher** | Turns the raw audience into 1 to 3 structured personas with journeys. Produces `_nalico_sdd/personas.md` |
| **Drafter** | Synthesizes ideation and personas into a complete PRD (problem, metrics, scope, non-goals, constraints, risks). Produces `_nalico_sdd/prd.md` |
| **Specs** (`/nalico-specs`) | Interviews the user feature by feature and writes one spec per feature in `_nalico_sdd/specs/`, with numbered business rules (`RN-NN-NNN`), acceptance criteria and execution order. Standalone, or delegated by `/nalico-new` |

### Code Forward Agents (evolution)

The bridge from specs to running code. Pipeline: `requirements → clarify → quality → plan → to-do → audit → coding → sync`. Use `/nalico-forward` as the entry point: it detects the **physical stage** of the active feature (by inspecting the artifacts on disk, not metadata) and suggests the next agent.

| Agent | Role |
|-------|------|
| **Nalico Forward** | Orchestrator. Detects the physical stage and suggests the next skill. Never executes code itself |
| **Requirements** | Turns a free-form idea into `requirements.md` anchored to the legacy, with `[DOUBT]` markers, gaps and glossary |
| **Clarify** | Up to 5 targeted questions to resolve `[DOUBT]` markers in place |
| **Quality** | Read-only auditor of writing clarity. Produces `requirements-audit.md` |
| **Plan** | Translates requirements into a technical proposal expressed as a **delta over the legacy**. Produces `roadmap.md`, `investigation.md`, `data-delta.md`, `onboarding.md`, `interfaces/` |
| **To-Do** | Decomposes the roadmap into atomic actions across five phases with stable IDs, dependencies and parallelism markers. Produces `actions.md` |
| **Audit** | Read-only cross-check between requirements, roadmap and actions. Produces `audit/cross-check.md` |
| **Coding** | Executes `actions.md`, flips checkboxes, writes `progress.jsonl`, `legacy-impact.md` and `regression-watch.md` |
| **Add** | Optional and repeatable after coding. Short amendment on the delivered feature: records it in `## Emendas` in `requirements.md`, then implements. Refuses anything needing a new dependency, a schema or contract change, a new public surface, an auth path, or anything outside the active feature's scope. Activation: `/nalico-add` |
| **Sync** | Optional convergence step after coding. Distills the delivered feature into an addendum in `_nalico_sdd/addenda/`, so the extraction keeps describing the system as it is today until the next full re-extraction. Never edits the original artifacts. Activation: `/nalico-sync` |
| **Principles** | Manages durable project rules (`principles.md`) and emits impact reports when they change |
| **Resume** | Swaps the active feature with one from the `paused-features` queue |

### Migration Team

Use after `/nalico` when the goal is to rebuild the legacy on a modern stack. Activate with `/nalico-migrate`. Pipeline: `Paradigm Advisor → Curator → Strategist → Designer → Screen Translator → Inspector`, with a human review pause between agents. Every artifact lands in `_nalico_sdd/migration/`.

| Agent | Role |
|-------|------|
| **Paradigm Advisor** | Detects the legacy paradigm, infers the target paradigm, forces a conscious user decision |
| **Curator** | Decides rule by rule: MIGRATE, DISCARD or HUMAN DECISION |
| **Strategist** | Evaluates Strangler Fig, Big Bang, Parallel Run, Branch by Abstraction and recommends one |
| **Designer** | Drafts target architecture, domain model, data model and data migration plan |
| **Screen Translator** | Translates legacy screens into executable specs in 2 phases (mode decision + spec generation), emitting golden files for the Inspector when an oracle is available |
| **Inspector** | Defines how to prove the new system is behaviorally equivalent to the legacy, with Gherkin parity specs |

### Pricing and Size Team

Seven agents led by `/nalico-pricing`: Advisor (sale model), Research (web references with sources), Profile (billing profile, with an 'I know' and a 'research for me' mode), Size and Estimate (per feature: three scenarios), Product (break-even calculator for licenses, rentals, subscriptions and app stores). Only Research touches the web.

### Front-end Team (Impeccable)

Nalico ships **[Impeccable](https://github.com/pbakaus/impeccable)** as its Front-end Team. Impeccable is created and maintained by **[Paul Bakaus](https://github.com/pbakaus)** and released under the [Apache License 2.0](agents/impeccable/LICENSE); all credit for the skill, its 24 commands and its design guidance goes to him. Nalico could have reverse-engineered Impeccable's documentation and rebuilt its guidance under its own name. That would be dishonest and unfair to its author, who did excellent work producing a frontend design library this good. So Nalico ships his work as it is, under his license, and gives him the recognition he deserves for it. Source code: [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable) · Website and docs: [impeccable.style](https://impeccable.style). It is one skill with 24 design commands for websites, dashboards, product UI, components and native screens: `shape`, `critique`, `audit`, `polish`, `bolder`, `quieter`, `distill`, `harden`, `onboard`, `animate`, `colorize`, `typeset`, `layout`, `delight`, `overdrive`, `clarify`, `adapt`, `optimize`, `live`, `generate`, plus `init`, `document` and `extract` for product and design-system context.

Start with `/impeccable init` once per project, then `/impeccable <command> <target>` (e.g. `/impeccable critique landing`, `/impeccable polish settings`). The first run downloads the Impeccable engine binary into `~/.impeccable/bin`; no Node runtime is required.

The copy under `agents/impeccable/` is synced verbatim from the upstream release tags by `scripts/sync-impeccable.mjs`; a daily GitHub Action opens a pull request whenever Impeccable publishes a new release, so `npx nalico update` always carries the current version. Source, version and commit are recorded in `agents/impeccable/nalico-bundle.json`.

### Translators (input adapters)

Use when the legacy "code" is not source code but a structured artifact like a visual workflow. Generates the SDD spec and prepares the state for the main pipeline to take over.

| Agent | Role |
|-------|------|
| **N8N Translator** | Reads N8N workflows exported as JSON and produces SDD specs ready for Python reimplementation. Activated via `/nalico-n8n` |

### Documentation Team (HTML mini-site)

After discovery completes, this team turns the extracted knowledge into a self-contained HTML mini-site under `_nalico_docs/`. Run `/nalico-docs` to orchestrate the full team, or activate any agent in isolation to regenerate only its pages.

| Agent | Role |
|-------|------|
| **Nalico Docs** | Orchestrates the team, runs the 3-question interview, computes deterministic seed. Activated via `/nalico-docs` |
| **Mapper** | Spatial structure: `arquitetura.html` (Code City 3D, Three.js), `modulos.html` (force-directed D3), `topologia.html` (legacy vs modern side-by-side) |
| **Analyst** | Quantitative data: `metricas.html` (Highcharts treemap, sankey, histogram, columns), `timeline.html` (events from `.nalico/chronicle.md`) |
| **Storyteller** | Narrative: `glossario.html` (client-side search), `deck.html` (6 to 10 navigable slides), `features/<spec>.html` (one per SDD spec) |
| **Publisher** | Final integration: `index.html` with hero + unique generative seal, auto-discovery of auxiliary HTMLs from other agents, link validation, local telemetry |

The team brings 5 shared skills (`nalico-arquitetura-3d`, `nalico-selo-generativo`, `nalico-highcharts-visualizer`, `nalico-especialista-d3`, `nalico-image-prompt-json`) which are installed automatically alongside the team. The output is a static mini-site that opens via `file://` with no server required.

### Bug Agents

A repository-native causal defect memory, organized by **context** (the feature/module/use case the user is talking about): each context folder under `_nalico_bugs/<context>/` aggregates everything of that area (annotated reports in `intake/`, self-contained bug folders, inspections and generated views incl. a clickable `graph.html`). Every bug carries a YAML front matter record traceable to the specs (`SPEC ↔ CODE ↔ TEST ↔ BUG`), a visual fix plan approved before any change, and a `DONE.md` lock once closed. Registering and fixing are strictly separate acts.

| Agent | Role |
|-------|------|
| **Bug** | Intake, triage, dedupe, classification and initial traceability. Never fixes. Activated via `/nalico-debugger` |
| **Bug Fix** | Lifecycle orchestrator: mitigation, reproduction capsule, evidence-based root cause, two approval gates (failing tests, then the change set), spec verdict with versioned addenda, closure policy. Activated via `/nalico-debugger-fix` |
| **Bug Debate** | Fixed-epoch multi-agent debate with an isolated judge, in three modes (`diagnosis`, `repair`, `spec`). Always opt-in, with cost shown upfront; external harnesses (Codex, Gemini CLI, ...) may join only with explicit consent. Activated via `/nalico-debugger-debate` |
| **Depth Inspection** | Deep sweep of a problematic feature through specialized lenses (spec conformance, data flow, contracts, error states, test coverage, concurrency). Diagnosis only; confirmed findings become registered bugs. Activated via `/nalico-depth-inspection` |
| **Bug Graph** | Regenerates the derived views: index, compact catalog, sparse relation matrix, mermaid graph with clusters and impact score, and the BUG ↔ SPEC traceability matrix on both ends (`_nalico_bugs/generated/` and `_nalico_sdd/traceability/bugs.md`). Activated via `/nalico-debugger-graph` |

### Code Quality Agents

Perfective and preventive maintenance on code that already works: improve the internal structure **without changing observable behavior**, and prove that preservation before touching the code. Organized by **context** under `_nalico_refactor/<context>/`, with each transformation anchored to the soul (`soul.md`) and confirmed specs. The founding rule: proposing a transformation and applying it are separate acts, and nothing touches the legacy without proof of behavior preservation (a **safety net** of characterization tests, plus soul and regression checks). Project code changes only through an approved, reversible diff gate.

| Agent | Role |
|-------|------|
| **Refactor** | Orchestrator: inventories improvement opportunities, prioritizes by real ROI (hotpath, not aesthetics), routes to the right specialist and runs the gates. Never applies a transformation. Activated via `/nalico-refactor` |
| **Restructure** | Internal structure at method/class level via the Fowler catalog, in small reversible steps. Activated via `/nalico-restructure` |
| **Modularize** | Splits a large piece into cohesive modules with well-defined responsibility, respecting the soul's boundaries. Activated via `/nalico-modularize` |
| **Decouple** | Reduces direct dependencies (dependency inversion, Feathers seams, cycle breaking), coupling measured before and after. Activated via `/nalico-decouple` |
| **Optimize** | Reduces time, memory and resource use, with a before/after measurement and preserved output. Activated via `/nalico-optimize` |
| **Simplify** | Replaces complex logic with a simpler one, with a proof of output equivalence. Activated via `/nalico-simplify` |
| **Standardize** | Applies naming, formatting and organization conventions from the project's dominant pattern, never changing semantics. Activated via `/nalico-standardize` |
| **Prune** | Removes dead code, and only what it can prove is dead, telling dead code from a suspected orphan. Activated via `/nalico-prune` |

---

## What is generated

```
_nalico_sdd/
├── inventory.md              # Project inventory
├── dependencies.md           # Dependencies with versions
├── code-analysis.md          # Technical analysis per module
├── data-dictionary.md        # Data dictionary
├── domain.md                 # Glossary and business rules
├── state-machines.md         # State machines in Mermaid
├── permissions.md            # Permission matrix
├── architecture.md           # Architectural overview
├── c4-context.md             # C4 Diagram: Context
├── c4-containers.md          # C4 Diagram: Containers
├── c4-components.md          # C4 Diagram: Components
├── erd-complete.md           # Full ERD in Mermaid
├── confidence-report.md      # Confidence report 🟢🟡🔴
├── gaps.md                   # Identified gaps
├── questions.md              # Questions for human validation
├── sdd/                      # Specs per component
│   └── [component].md
├── openapi/                  # API specs (if applicable)
├── user-stories/             # User stories (if applicable)
├── adrs/                     # Retroactive architectural decisions
├── flowcharts/               # Flowcharts in Mermaid
├── sequences/                # Sequence diagrams
├── ui/                       # Interface specs (Visor)
├── database/                 # Database specs (Data Master)
├── design-system/            # Design tokens (Design System)
├── addenda/                  # Post-delivery addenda, one per feature (Sync)
└── traceability/
    ├── spec-impact-matrix.md # Which spec impacts which
    └── code-spec-matrix.md   # Code file to corresponding spec
```

In a greenfield run, `/nalico-new` adds the following on top of `_nalico_sdd/`:

```
_nalico_sdd/
├── newproject-brief.md      # Initial brief (Nalico New)
├── ideation.md              # Structured brainstorm (Ideator)
├── personas.md              # Personas with journeys (Researcher)
├── prd.md                   # Product Requirements Document (Drafter)
└── specs/
    ├── index.md             # execution order and status (Nalico Specs)
    └── NN-[feature].md      # one spec per feature, numbered business rules (Nalico Specs)
```

Forward features land in a separate folder, `_nalico_forward/` by default:

```
_nalico_forward/
└── <NNN>-<short-name>/      # One folder per feature
    ├── requirements.md
    ├── roadmap.md
    ├── investigation.md
    ├── data-delta.md
    ├── onboarding.md
    ├── interfaces/
    ├── actions.md
    ├── progress.jsonl
    ├── legacy-impact.md
    ├── regression-watch.md
    └── audit/
        ├── requirements-audit.md
        └── cross-check.md
```

After `/nalico-coding`, the optional `/nalico-sync` distills the delivered feature into `_nalico_sdd/addenda/<feature-id>-<short-name>.md`. The addendum is a bridge: it keeps the extraction representative of the system as it is today, points at the sections of `architecture.md` and `domain.md` that drifted, and is marked as superseded by the next full re-extraction. Original extraction artifacts are never edited.

Ideation Agents write only inside `_nalico_sdd/brainstorms/` (one folder per session) and `.nalico/active-ideation.json`. They never touch project code and never produce code.

The Documentation Team writes only inside `_nalico_docs/` (HTML mini-site, fully offline).

Bug Agents write only inside `_nalico_bugs/` (one folder per bug, plus generated views), spec addenda in `_nalico_sdd/addenda/` and the generated mirror `_nalico_sdd/traceability/bugs.md`. Original specs are never edited; project code changes only through approval gates with explicit diffs.

Code Quality Agents write only inside `_nalico_refactor/` (opportunities, plans and transformation records per context). Project code changes exclusively through an approved, reversible diff gate, and only after the safety net proves behavior is preserved.

### Confidence scale

Every statement in the specs is marked with:

| Mark | Meaning |
|------|---------|
| 🟢 CONFIRMED | Extracted directly from code — can be cited with file and line |
| 🟡 INFERRED | Deduced from patterns — may be wrong |
| 🔴 GAP | Not determinable from code — requires human validation |

---

## Supported engines

| Engine | File created | Skills path | Activation |
|--------|-------------|-------------|------------|
| Claude Code ⭐ | `CLAUDE.md` | `.claude/skills/nalico-*/` and `.agents/skills/nalico-*/` | `/nalico` |
| Codex ⭐ | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| Cursor ⭐ | `.cursorrules` | `.agents/skills/nalico-*/` | `/nalico` |
| Gemini CLI | `GEMINI.md` | `.agents/skills/nalico-*/` | `/nalico` |
| Windsurf | `.windsurfrules` | `.agents/skills/nalico-*/` | `/nalico` |
| Antigravity | `AGENTS.md` | `.agents/skills/nalico-*/` | `/nalico` |
| Kiro | (none) | `.kiro/skills/nalico-*/` and `.agents/skills/nalico-*/` | `/nalico` |
| Opencode | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| Hermes | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| Cline | `.clinerules` | `.agents/skills/nalico-*/` | `/nalico` |
| Roo Code | `.roorules` | `.agents/skills/nalico-*/` | `/nalico` |
| GitHub Copilot | `.github/copilot-instructions.md` | `.agents/skills/nalico-*/` | `/nalico` |
| Aider | `CONVENTIONS.md` | `.agents/skills/nalico-*/` | `nalico` |
| Amazon Q Developer | `.amazonq/rules/nalico.md` | `.agents/skills/nalico-*/` | `/nalico` |

---

## CLI commands

```bash
npx nalico install      # Install Nalico in the project (all agents)
npx nalico status       # Show current analysis state
npx nalico update       # Update everything to the latest version (all agents)
npx nalico add-engine   # Add support for a new engine
npx nalico uninstall    # Remove Nalico from the project
```

The `update` command detects files you modified via SHA-256 and never overwrites customizations.
The `uninstall` command removes only files created by Nalico — nothing from the legacy project is touched.

---

## Internal structure

```
.nalico/
├── state.json          # Analysis state between sessions
├── config.toml         # Project configuration
├── config.user.toml    # Personal preferences (don't commit)
├── plan.md             # Exploration plan (user-editable)
├── version             # Installed version
├── context/
│   ├── surface.json    # Generated by Scout
│   └── modules.json    # Generated by Archaeologist
└── _config/
    ├── manifest.yaml       # Installation metadata
    └── files-manifest.json # SHA-256 hashes for safe updates

.agents/skills/         # Universal skills (all compatible agents)
.claude/skills/         # Mirror for Claude Code
```

---

## Contributing

Contributions are welcome. Open an issue to discuss before submitting a PR.

```bash
git clone https://github.com/RicardoNunes78/nalico_fwk_sdd_aici.git
cd nalico
npm install
```

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for the full text, [NOTICE.md](NOTICE.md) for the attribution notice, and [LICENSING.md](LICENSING.md) for the licensing policy.

### Copyright

- Copyright (c) 2026 Sandeco: the original project (Reversa).
- Copyright (c) 2026 NALICO: new contributions, modifications and maintenance of this derived project.

### Original Project

Framework Nalico IA is an independent evolution of Reversa, a framework originally developed by Sandeco and released under the MIT License.

- Original repository: https://github.com/sandeco/reversa
- Original paper: Macedo & da Costa, 2026, [arXiv:2605.18684](https://arxiv.org/abs/2605.18684)

### Authorship and maintenance

- **Original project:** authored by Sandeco.
- **New contributions** (architectural changes, new features, integrations): authored by NALICO.
- **Maintenance of this derived project:** NALICO.

This project is independently maintained. It is not affiliated with, and not endorsed by, the original author.

### Acknowledgments

Thanks to Sandeco for the original work, and to Paul Bakaus, author of Impeccable, whose skill ships in the Front-end Team under the Apache License 2.0. Acknowledgment does not imply endorsement.

### Third-party components

| Component | Author | License | Where |
|-----------|--------|---------|-------|
| [Impeccable](https://github.com/pbakaus/impeccable) | Paul Bakaus | [Apache License 2.0](agents/impeccable/LICENSE) · [NOTICE](agents/impeccable/NOTICE.md) | `agents/impeccable/` (Front-end Team) |

Runtime dependencies and their licenses are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
