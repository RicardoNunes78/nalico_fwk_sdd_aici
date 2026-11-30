# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Docker First: every project runs with Docker Desktop (premise, installed and running locally). Templates in `templates/docker/` give a Hello World with three Compose profiles: dev (port 8080), uat (8081) and prd (8082). The installer copies them to `.nalico/templates/docker/`.
- `/nalico-specs` always writes the foundation feature `00-fundacao.md`: Hello World in dev, uat and prd, a prerequisite of every other feature. `check-specs.py` accepts numbering from 00.
- Installer warns when Docker Desktop is not running, without blocking the installation.
- `/nalico-specs`: interview-based command that creates one spec per feature in `_nalico_sdd/specs/`, with numbered business rules (`RN-NN-NNN`), implementation steps (`PS-NN-MMM`) and an execution order listed in `index.md`.
- `/nalico-new` delegates its specs stage to `/nalico-specs`. In express mode, `/nalico-specs` runs without questions and marks inferred rules.
- `/nalico-forward` reads `_nalico_sdd/specs/` as the entry point when `index.md` exists.
- Licensing and governance documents: `NOTICE.md`, `LICENSING.md`, `THIRD_PARTY_NOTICES.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md` and `CLAUDE.md`.
- Installer: stack questions at install time (type of application, language, framework, ORM, frontend, database, libraries, hosting, notes), with suggestions and a "not decided yet" option. Saved to `.nalico/stack.json`, which `/nalico-specs` reads instead of asking again.
- `/nalico-specs` fase 1b: stack and technology interview before the features, recorded once in `_nalico_sdd/specs/stack.md` and referenced by every feature (section `2. Stack aplicável`).
- `scripts/check-specs.py`: validates `_nalico_sdd/specs/` (index, file names, rule IDs, Quando/Então, dependencies, status).
- `docs/roteiro-teste-nalico-specs.md`: step-by-step test plan for `/nalico-specs` and the greenfield flow.

### Changed
- Installer: every question from item 2 on can go back to the previous item. Lists and checkboxes have a "← Voltar ao item anterior" option, and text fields accept `/voltar`. The previous answer is kept as the default. Engine, general and stack questions run through one controller (`lib/installer/wizard.js`).
- Installer: new question 3, "Brief: o que você quer construir?", saved to `.nalico/brief.md`. Later questions are renumbered (4 to 9), and stack questions are now 10 to 18. `/nalico-specs` uses the brief as its starting point.
- Interview style: requirement questions use menus with a recommendation (`(recomendado)`, Enter accepts it) and "Outra (descrever)". Shared rule in `agents/nalico/references/interview-style.md` and in every engine entry template.
- `/nalico`: documentation level menu now recommends **Completo**, and Enter selects it (previously Enter selected Essencial). Language and plan-approval questions use menus.

- Project renamed from Reversa to Nalico: package name, CLI command, output folders (`_nalico_sdd/`, `.nalico/`), agent names (`nalico-*`) and documentation.
- Copyright notice in `LICENSE` now includes the maintainer of the derived project, in addition to the original copyright.
- Project links now point to the derived repository. The original project is still credited in `NOTICE.md`.

### Removed
- `nalico-spec-sdd` is no longer installed. Its skill folder was moved to `archive/nalico-spec-sdd/`, and it has no role in the greenfield pipeline.

## [1.3.6]

Version inherited from the original project (Reversa). Its release history is kept in the original repository: https://github.com/sandeco/reversa
