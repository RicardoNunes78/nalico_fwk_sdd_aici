# The greenfield agents

Five agents make up the Code New Project Agents Team. The orchestrator (`/nalico-new`) drives the other four in a fixed sequence. Each agent reads what the previous one produced and adds its own artifact.

---

## Pipeline

```
Nalico New (orchestrator)
        │
        ▼
Ideator → Researcher → Drafter → Specs
```

There is a `CONTINUAR` checkpoint between agents. The orchestrator never advances on its own.

---

## 1. Nalico New (orchestrator)

**Command:** `/nalico-new`

Reads the initial brief (passed inline or asked interactively), saves `_nalico_sdd/newproject-brief.md`, walks the four functional agents in fixed order, and writes a checkpoint in `state.json#newproject_progress` after each stage.

Detects re-execution: if a pipeline is already in progress, asks whether to continue, recreate or re-run from a specific agent.

**Produces:** `_nalico_sdd/newproject-brief.md` and the orchestrator state under `state.json#newproject_progress`.

---

## 2. Ideator

**Command:** `/nalico-ideator`

Structured brainstorm with six divergent questions: root problem, value delivered, alternatives, raw audience, success metrics, dangerous assumptions. Asks one question at a time (when the engine does not support batching), waits for the answer before moving on, and never collapses the questions into a single multi-shot prompt.

**Produces:** `_nalico_sdd/ideation.md`.

---

## 3. Researcher

**Command:** `/nalico-researcher`

Turns the raw audience from `ideation.md` into one to three structured personas with journeys (entry, friction, outcome). The user chooses the number of personas; the agent only suggests based on the breadth of the audience description.

**Produces:** `_nalico_sdd/personas.md`.

---

## 4. Drafter

**Command:** `/nalico-drafter`

Synthesizes ideation and personas into a complete PRD: problem, success metrics, scope, non-goals, constraints, risks, open questions. Works as a synthesizer, not an interviewer: extracts everything it can from the two sources and asks at most two coverage questions to fill the most critical gaps. Anything that remains undefined is marked `🟡 [INDEFINIDO, validar com usuário]`.

**Produces:** `_nalico_sdd/prd.md`.

---

## 5. Specs per feature

**Command:** `/nalico-specs`

Interviews the user feature by feature and writes one spec per feature, with numbered business rules (`RN-NN-MMM`, in the form *When / Then / Else*), acceptance criteria, implementation steps and a numbered execution order. Each rule comes from an answer the user gave; anything the agent had to infer is marked `⚠️ inferred` and listed under Pending.

It runs standalone, or as the specs stage of `/nalico-new`. In guided mode it asks questions. In express mode it runs without questions: it derives the features from the PRD and marks the inferred rules.

**Produces:** `_nalico_sdd/specs/NN-<feature>.md` (one per feature) and `_nalico_sdd/specs/index.md` (execution order and status). `/nalico-forward` reads these files.

---

## Running manually

You rarely need to call an isolated agent. `/nalico-new` orchestrates everything. But if an agent failed or you want to redo a stage:

```
/nalico-new                    # detects in-progress pipeline, offers Continue / Recreate / Re-run from
/nalico-ideator                # standalone, reads newproject-brief.md
/nalico-researcher             # standalone, reads ideation.md
/nalico-drafter                # standalone, reads ideation.md + personas.md
/nalico-specs                   # standalone, interviews and writes specs in _nalico_sdd/specs/
```

Each standalone agent verifies its own preconditions and aborts with a clear message pointing at the missing artifact.
