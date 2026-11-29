# The Forward agents

Eleven agents make up the Code Forward Agents Team. The orchestrator (`/nalico-forward`) detects the physical stage of the active feature and suggests the next skill. The other ten cover the lifecycle from a free-form idea to running code, and then back into the extraction.

The orchestrator runs in **two scenarios**: evolution of a legacy with `_nalico_sdd/` populated, or greenfield, where there is no extraction yet. In both cases it prepares the folders and never blocks the pipeline.

---

## Pipeline

```
Nalico Forward (orchestrator, optional entry point)
        │
        ▼
Requirements → Clarify → Quality → Plan → To-Do → Audit → Coding → Sync
                (optional)  (optional)             (optional)          (optional)

Principles and Resume run outside this linear flow.
```

There is a `CONTINUAR` checkpoint between agents. Each skill verifies its own preconditions and refuses to run if a required predecessor is missing. `nalico-coding` is the strictest: it aborts unless `_nalico_sdd/` holds a context anchor, either the legacy pair `architecture.md` + `domain.md` (from `/nalico`) or the greenfield pair `prd.md` + at least one spec in `sdd/` (from `/nalico-new`), to keep the specs-to-code bridge solid.

---

## 1. Nalico Forward (orchestrator)

**Command:** `/nalico-forward`

Looks at `.nalico/state.json` and `_nalico_forward/<feature>/` to detect the physical stage by inspecting the artifacts on disk (not metadata). Suggests the next skill, never executes it automatically: every transition ends with a `CONTINUAR` request.

Detects greenfield (no `_nalico_sdd/`), creates the folders that would have been created by `/nalico`, and lets the pipeline run without blocking.

**Produces:** nothing on its own. Pure routing.

---

## 2. Requirements

**Command:** `/nalico-requirements`

Turns a free-form idea ("I want users to export their invoices as PDF") into a complete `requirements.md`, anchored to `_nalico_sdd/architecture.md`, `domain.md`, `state-machines.md` and the glossary. Marks open points with `[DOUBT]`, lists gaps and registers the feature in `.nalico/active-requirements.json`.

Detects in-progress features: if another one is active, asks the user to continue, run in parallel (pausing the previous one) or abandon. Never decides on its own.

**Produces:** `requirements.md` and an entry in `active-requirements.json`.

---

## 3. Clarify

**Command:** `/nalico-clarify`

Generates up to five targeted questions to clear `[DOUBT]` markers, vague phrases ("probably", "maybe") and obvious gaps. Questions are multiple choice or short answer, never open. Answers are integrated back into `requirements.md` under a dated `## Clarifications` section.

**Produces:** in-place edits to `requirements.md`.

---

## 4. Quality

**Command:** `/nalico-quality`

Read-only auditor of writing clarity. Asks: *is this prose good enough to plan against without rework?*. Categories: clarity, completeness, terminology, scenario coverage, edge cases, jargon, implicit solutions, alignment with `principles.md`. Verdict: Approved, Approved with reservations or Rejected. Does not check implementation tests.

**Produces:** `audit/requirements-audit.md`.

---

## 5. Plan

**Command:** `/nalico-plan`

The evolution architect. Translates requirements into a concrete technical proposal expressed as a **delta over the legacy**, never a full re-architecture. Each decision carries a confidence marker (🟢 strong evidence, 🟡 partial or based on accepted assumptions, 🔴 weak). Conflicts with `principles.md` are flagged but never silently overridden.

**Produces:** `roadmap.md`, `investigation.md`, `data-delta.md`, `onboarding.md`, `interfaces/*` (one file per affected external contract).

---

## 6. To-Do

**Command:** `/nalico-to-do`

Decomposes the roadmap into atomic actions across five fixed phases: Preparation, Tests, Core, Integration, Polish. Each action gets a stable ID (`T001`, `T002`, ..., never recycled), explicit dependencies, a target file, an inherited confidence marker and a `[//]` flag when it can run in parallel with siblings.

**Produces:** `actions.md`.

---

## 7. Audit

**Command:** `/nalico-audit`

Read-only cross-check between requirements, roadmap and actions. Findings are reported with severity (CRITICAL, HIGH, MEDIUM, LOW), grouped along four axes: coverage, consistency, coherence with the legacy (`_nalico_sdd/domain.md`, `architecture.md`) and sanity of the actions graph (no cycles, parallel tasks do not share files). The skill never edits the analyzed documents, even if the user asks.

**Produces:** `audit/cross-check.md`.

---

## 8. Coding

**Command:** `/nalico-coding`

The executor. Walks `actions.md` phase by phase, respects `[//]` parallelism and dependencies, flips checkboxes from `[ ]` to `[X]` only on success and appends one line per action to `progress.jsonl`. On completion (full or partial) writes two trails for the next Discovery run:

- `legacy-impact.md`: which legacy files were touched.
- `regression-watch.md`: invariants that must remain true on the next Nalico extraction.

**Produces:** source code, updated checkboxes in `actions.md`, `progress.jsonl`, `legacy-impact.md`, `regression-watch.md`.

---

## 9. Add

**Command:** `/nalico-add`

The amender. After a feature ships, small adjustments always follow: change a label, enlarge a title, add a loading state, fix a spacing. Running the whole forward pipeline for that is too expensive, and asking for it straight in the chat leaves the spec behind the code. `/nalico-add` closes that gap: it records the amendment in the active feature's spec and implements it in the same pass, in that order.

Refusing is part of the job. Two gates run before anything is written. The **size gate** rejects anything that needs a new dependency, a schema or API contract change, a new public surface, or a change in an auth, permission or payment path. The **belonging gate** rejects anything that is not about what the active feature delivered, measured against the affected-files table in `legacy-impact.md` and the goal stated in `requirements.md`. Either gate trips and the skill points at `/nalico-requirements` without writing a line.

Amendments get IDs `E001`, `E002`, ... and land in an `## Emendas` section. Actions it appends to `actions.md` are born closed `[X]`, so `/nalico-sync` never nags about work already finished.

**Produces:** entries in `## Emendas` in `requirements.md` and `actions.md`, source code, appended rows in `legacy-impact.md` and lines in `progress.jsonl`.

**Requires:** an active feature in `.nalico/active-requirements.json` and a `legacy-impact.md` from `/nalico-coding`.

---

## 10. Sync

**Command:** `/nalico-sync`

The convergence step. Between a forward delivery and the next full `/nalico` re-extraction, `_nalico_sdd/` goes stale: the code already moved, but `architecture.md` and `domain.md` still describe the previous system. Sync closes that gap by distilling the delivered feature into an **addendum**, so whoever reads the extraction next — human or agent — sees the system as it is today.

It reads `legacy-impact.md` (required, the main source of the delta), `regression-watch.md`, `requirements.md` and `progress.jsonl`, and detects the scenario automatically: legacy (`architecture.md` + `domain.md` present) or greenfield (`prd.md` + specs in `sdd/`). If `actions.md` still has open `[ ]` actions, it does not decide alone: it offers a menu (partial sync now, or wait for `/nalico-coding` to finish).

The addendum carries a `## Vigência` (validity) section and points at the extraction sections that drifted, without ever editing them. The next full re-extraction marks it as superseded.

**Produces:** `_nalico_sdd/addenda/<feature-id>-<short-name>.md`. Original extraction artifacts untouched.

**Requires:** an active feature in `.nalico/active-requirements.json` and a `legacy-impact.md` from `/nalico-coding`.

---

## 11. Principles

**Command:** `/nalico-principles`

Manages durable project rules in `.nalico/principles.md`, separated from feature requirements. Principles are rare (typically less than once a month), use roman numerals (I, II, III, ...) that are never recycled and changes are tracked in a history section. When a principle changes, the skill emits an impact report (`principles-impact-YYYYMMDD.md`) suggesting template adjustments. The human applies them, the skill never auto-rewrites templates.

**Produces:** `.nalico/principles.md` and `principles-impact-YYYYMMDD.md` on each change.

---

## 12. Resume

**Command:** `/nalico-resume`

Swaps the active feature with one from `paused-features`. Detects the physical stage of each paused feature, surfaces any orphaned entries (folder deleted manually) and never creates new features.

**Produces:** in-place swap of `active-requirements.json`. No feature artifacts touched.

---

## Running manually

`/nalico-forward` is the recommended entry point when you do not remember where the active feature stopped. But each skill can be activated standalone:

```
/nalico-forward                 # detect stage and suggest next skill
/nalico-requirements <idea>     # new feature from a free-form idea
/nalico-clarify                 # resolve [DOUBT] markers in requirements.md
/nalico-quality                 # audit writing clarity (read-only)
/nalico-plan                    # delta over legacy from requirements.md
/nalico-to-do                   # atomic actions from roadmap.md
/nalico-audit                   # cross-check between the three docs (read-only)
/nalico-coding                  # execute actions.md
/nalico-add <adjustment>        # short amendment on the delivered feature
/nalico-sync                    # converge the delivered feature into _nalico_sdd/addenda/
/nalico-principles              # manage durable rules
/nalico-resume                  # swap with a paused feature
```

Hooks declared in `.nalico/hooks.yml` (`before-<stage>` and `after-<stage>` slots) apply on every transition.
