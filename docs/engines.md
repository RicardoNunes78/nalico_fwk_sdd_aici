# Supported engines

Nalico works with the leading AI engines on the market. The installer automatically detects which ones are present in the environment, but you can add more at any time with `npx nalico add-engine`.

---

## Compatibility

| Engine | File created | Skills path | How to activate |
|--------|-------------|-------------|-----------------|
| **Claude Code** ⭐ | `CLAUDE.md` | `.claude/skills/nalico-*/` and `.agents/skills/nalico-*/` | `/nalico` |
| **Codex** ⭐ | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| **Cursor** ⭐ | `.cursorrules` | `.agents/skills/nalico-*/` | `/nalico` |
| **Gemini CLI** | `GEMINI.md` | `.agents/skills/nalico-*/` | `/nalico` |
| **Windsurf** | `.windsurfrules` | `.agents/skills/nalico-*/` | `/nalico` |
| **Antigravity** | `AGENTS.md` | `.agents/skills/nalico-*/` | `/nalico` |
| **Kiro** | (none) | `.kiro/skills/nalico-*/` and `.agents/skills/nalico-*/` | `/nalico` |
| **Opencode** | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| **Hermes** | `AGENTS.md` | `.agents/skills/nalico-*/` | `nalico` |
| **Cline** | `.clinerules` | `.agents/skills/nalico-*/` | `/nalico` |
| **Roo Code** | `.roorules` | `.agents/skills/nalico-*/` | `/nalico` |
| **GitHub Copilot** | `.github/copilot-instructions.md` | `.agents/skills/nalico-*/` | `/nalico` |
| **Aider** | `CONVENTIONS.md` | `.agents/skills/nalico-*/` | `nalico` |
| **Amazon Q Developer** | `.amazonq/rules/nalico.md` | `.agents/skills/nalico-*/` | `/nalico` |

---

## Claude Code

The most tested engine with the best support. Uses native slash commands, making activation intuitive. Nalico creates files in both `.claude/skills/` and `.agents/skills/` (for compatibility with other engines that may be added later).

---

## Codex

Fully compatible. Since Codex doesn't use slash commands, activation is by the agent name directly: `nalico`, `nalico-scout`, etc. The `AGENTS.md` file at the project root serves as the entry point.

---

## Cursor

Compatible via `.cursorrules`. Cursor reads the rules from this file and the agents are available as skills.

---

## Gemini CLI and Windsurf

Full support. Agents live in `.agents/skills/` and are accessed via each engine's native mechanisms.

---

## Antigravity

Google's agentic development platform, released in November 2025. Reads `AGENTS.md` natively (same file as Codex). If Codex is already installed in the project, the existing `AGENTS.md` is reused without duplication. CLI command: `agy`.

---

## Kiro

Amazon's agentic IDE. Kiro natively discovers skills in `.kiro/skills/`, no steering document required. The installer places agents in `.kiro/skills/` (and also in `.agents/skills/` for compatibility with other engines). Activation is via `/nalico` or auto-discovery from the skill description.

---

## Opencode

Open source coding agent for the terminal (SST). Reads `AGENTS.md` natively, same convention as Codex. CLI command: `opencode`. Like Codex, activation is by agent name: `nalico`.

---

## Hermes

Personal agent for the terminal (Python). Reads `AGENTS.md` natively, same file as Codex. CLI command: `hermes`. Activation is by agent name: `nalico`.

Hermes only discovers skills in its own home (`~/.hermes/skills/`), never in the project, so it reaches the Nalico agents through the path named in `AGENTS.md` (`.agents/skills/nalico/SKILL.md`), not by auto-discovery. If you want them as native `/nalico` slash commands, add the project's `.agents/skills` as an **absolute** path to `skills.external_dirs` in Hermes' `config.yaml` (relative entries resolve against `HERMES_HOME`, not the project). The installer never touches that file.

---

## Cline and Roo Code

VS Code extensions with custom rules support via `.clinerules` and `.roorules` respectively. The pattern is identical to Cursor and Windsurf: a rules file at the project root that instructs the agent when activating `/nalico`.

---

## GitHub Copilot

Uses `.github/copilot-instructions.md` as a custom instructions file, automatically read by Copilot in every session. The installer creates the file inside `.github/` (which may already exist in the project).

---

## Aider

Coding agent for the terminal. The entry file `CONVENTIONS.md` at the root is passed via `--read CONVENTIONS.md` or configured in `.aider.conf.yml`. Like Codex and Opencode, activation is by name: `nalico`.

---

## Amazon Q Developer

AWS AI CLI. Uses rules in `.amazonq/rules/` to instruct the agent per project. The installer creates `.amazonq/rules/nalico.md` without interfering with other rules you may already have in that folder.

---

## Multiple engines in the same project

You can have all engines installed at the same time. Agents in `.agents/skills/` are shared by all of them. The installer creates the specific entry files for each engine without conflict.

If you work in a team where each person uses a different engine, this works normally: everyone uses their engine's entry file, but all agents are in the same place.
