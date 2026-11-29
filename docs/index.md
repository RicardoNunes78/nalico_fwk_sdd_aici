# Nalico

**Turn legacy systems into executable specifications for AI agents.**

You know that system nobody wants to touch? The one that's been running for 10 years, makes money every day, but nobody really knows what it does on the inside? Nalico was built for it.

---

## What is Nalico?

Nalico is a specification reverse-engineering framework. You install it inside a legacy project, activate an AI agent you already use, and it coordinates a team of specialists to analyze the code and generate complete, traceable, ready-to-use specifications for any coding agent.

**In other words:** Nalico turns undocumented code into operational contracts that an AI agent can understand and use to safely evolve the system.

---

## Quick start

In the root of your project:

```bash
npx nalico install
```

Then open the project in your favorite AI agent and choose the workflow:

```
/nalico              # discover and specify an existing system
/nalico-autonomous   # same discovery, end to end, with no intermediate stops
/nalico-new          # turn a new product idea into PRD and SDD specs
/nalico-specs         # create per-feature specs with numbered rules (interview)
/nalico-forward      # evolve the system from specs to code, one feature at a time
/nalico-debugger     # register and trace a defect back to the specs
```

That's it. Nalico takes the wheel and guides you to the end.

---

## What you'll find here

<div class="grid cards" markdown>

- **Why Nalico exists**

    The problem it solves and why it matters.

    [:octicons-arrow-right-24: Read more](por-que-nalico.md)

- **Installation**

    Two minutes and you're ready to go.

    [:octicons-arrow-right-24: Install](instalacao.md)

- **Analysis pipeline**

    The 5 phases that turn code into specification.

    [:octicons-arrow-right-24: See pipeline](pipeline.md)

- **Agents**

    10 specialized Teams: Core, New Project, Code Forward, Migration, Code Quality, Documentation, Pricing, Front-end (Impeccable), Bug Agents and Translators.

    [:octicons-arrow-right-24: See agents](agentes/index.md)

- **Start a new project**

    Go from a one-line idea to personas, PRD and scored SDD specs.

    [:octicons-arrow-right-24: Use /nalico-new](newproject/index.md)

</div>

---

## Safety guarantee

!!! danger "💾 Back up your project before starting"
    Although Nalico never modifies your files, AI agents can make mistakes. **We strongly recommend:**

    1. **Version the project in Git** — make sure all files are committed before starting the analysis
    2. **Have the repository on GitHub** (or GitLab, Bitbucket) — so you have a safe remote copy
    3. **Make a local copy of the folder** — a simple `cp -r my-project my-project-backup` protects against any unexpected event

    If something unexpected happens during analysis, you can restore the original state with `git restore .` or from the backup copy.

!!! warning "Nalico never touches your files"
    Agents write **only** to `.nalico/` and `_nalico_sdd/`. No file in your project is modified, deleted, or overwritten. Ever.

!!! info "No API keys"
    Nalico does not request, store, or transmit API keys from any service. The intelligence comes from the agent you already use in your environment, like Claude Code, Codex, Gemini CLI etc.
