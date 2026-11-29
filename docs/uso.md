# How to use

## Activate Nalico

After installing, open the project in your AI agent and activate Nalico:

=== "Claude Code / Cursor / Gemini CLI"

    ```
    /nalico
    ```

=== "Codex and engines without slash commands"

    ```
    nalico
    ```

That's it. Nalico takes control and coordinates the entire analysis from there.

---

## Choosing the entry command

`/nalico` is the entry point for analyzing an existing system, but it is not the only workflow:

| Goal | Command |
|------|---------|
| Analyze an existing legacy and produce specs | `/nalico` |
| Same analysis, end to end, with no intermediate stops | `/nalico-autonomous` |
| Start a brand new project from a one-line idea | `/nalico-new` (add `expresso` to go all the way to code) |
| Create per-feature specs with numbered business rules | `/nalico-specs` |
| Evolve the system one feature at a time, spec to code | `/nalico-forward` |
| Implement a queue of features (e.g. features 10 to 20) end to end, with no stops | `/nalico-forward-autonomous` |
| Add a short amendment to the feature you just delivered | `/nalico-add` |
| Converge a delivered feature back into the extraction | `/nalico-sync` |
| Rebuild the legacy on a modern stack | `/nalico-migrate` |
| Improve the internal structure without changing observable behavior | `/nalico-refactor` |
| Render the extracted knowledge as an HTML mini-site | `/nalico-docs` |
| Register and fix defects with causal traceability | `/nalico-debugger`, `/nalico-debugger-fix` |
| Decide how to sell and price the product or each feature | `/nalico-pricing` |
| Design, critique, audit or polish a frontend interface (Impeccable) | `/impeccable` |

---

## Unattended mode

If you want the analysis to run without you in front of the terminal:

```
/nalico-autonomous
```

It runs the exact same agents and phases as `/nalico`, but concentrates every question in a **single interview at the start** (installation data, documentation level, spec organization) and skips whatever is already answered in `.nalico/state.json`. After the interview it goes to the end, pausing only for the closed list of situations that genuinely require a human.

The same idea exists on the greenfield side: `/nalico-new expresso "<your idea>"` goes from the idea to implemented code without stopping, chaining into the forward cycle once the specs are done.

To evolve a system that already has specs, `/nalico-forward-autonomous` runs the forward cycle over a queue of features (e.g. "features 10 to 20"), from requirements to sync, one after another. It is the command to use with `/goal`, for example `/goal run /nalico-forward-autonomous on features 10 to 20, use the defaults`. It writes project code only in the coding phase and only where `.nalico/nalico-config.json` allows; with the policy blocked, it stops before starting.

!!! warning "Made for sessions with automatic approval"
    These modes are meant for environments where tools are auto-approved (Claude Code YOLO mode or equivalent). Since nobody is approving each action, the guardrails are stricter: writes stay inside `.nalico/` and the output folders, and no destructive or outward-facing command (delete, `git push`, publish, install dependencies) is ever run on its own. Even so, back up your project before starting, as recommended on the [home page](index.md). `/nalico-forward-autonomous` is the exception: its coding phase edits project code, only where `.nalico/nalico-config.json` allows, and runs the builds, tests and installs that `actions.md` explicitly asks for.

---

## What happens when you activate

Nalico checks whether an analysis is already in progress:

**First time:** it creates a personalized exploration plan for your project, presents it to you for approval, and starts the analysis at phase 1.

**Resumed session:** it reads the checkpoint saved in `.nalico/state.json` and continues exactly where it left off. It doesn't matter if you closed the editor, restarted your machine, or left it sleeping for three days.

---

## Typical flow of a complete analysis

```
You type /nalico
        ↓
Nalico creates the exploration plan
        ↓
You review and approve the plan
        ↓
Scout maps the project surface
        ↓
Nalico presents the Scout summary and you choose the documentation level
        ↓
Archaeologist analyzes module by module
        ↓
Detective and Architect interpret what was found
        ↓
Writer generates specifications (one at a time, with your approval)
        ↓
Reviewer reviews everything and raises validation questions
        ↓
Specifications ready in _nalico_sdd/
```

The process is incremental and conversational. You don't need to be present all the time: Nalico notifies you when it needs you.

---

## How long does it take?

Depends on project size, but a general rule:

| Project size | Estimate |
|--------------|----------|
| Small (< 10 modules) | 2 to 4 sessions |
| Medium (10 to 30 modules) | 5 to 10 sessions |
| Large (30+ modules) | 10+ sessions |

The Archaeologist analyzes one module per session on purpose, to conserve context. For large projects, you'll resume several times, but each resume is automatic and lossless.

---

## Tip: context overflow

If the session gets too long and context starts running out, Nalico saves the checkpoint automatically and warns you:

> "I'll pause here. Everything is saved. Type `/nalico` in a new session to continue."

No drama. No loss. Just continue later.

---

## Documentation level

After the Scout finishes, Nalico presents a summary of what it found (number of modules, integrations, whether a database is present) and asks which volume of documentation you want for the project:

| Level | When to use | What it generates |
|-------|-------------|-------------------|
| **Essential** | Simple projects, scripts, prototypes | Core artifacts: code analysis, domain, architecture, SDD specs |
| **Complete** | Medium projects, small teams (default) | Everything in essential + C4 diagrams, ERD, ADRs, OpenAPI, user stories and traceability matrices |
| **Detailed** | Enterprise systems, multiple teams | Everything in complete + per-function flowcharts, expanded ADRs, deployment diagram and mandatory cross-review |

The choice is saved in `.nalico/state.json` and all subsequent agents respect it automatically. If you need to adjust it after the analysis has started, just edit the `doc_level` field in that file.

---

## Activating a specific agent manually

If you want to run an agent standalone, without going through the orchestrator:

```
/nalico-scout
/nalico-detective
/nalico-data-master
```

Useful when you already have an analysis in progress and want to run a specific agent for a particular reason.
