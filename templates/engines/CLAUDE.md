# Nalico

> Framework de Engenharia Reversa instalado neste projeto.

## Como usar

Use o fluxo adequado no chat:

- `/nalico` — descobrir e documentar um sistema existente
- `/nalico-new` — criar PRD e specs para um projeto novo
- `/nalico-forward` — implementar ou evoluir código a partir das specs
- `/nalico-migrate` — planejar a migração de um sistema legado
- `/nalico-docs` — gerar o mini-site visual da documentação
- `/impeccable` — design de front-end: criticar, auditar e polir interfaces (Impeccable, Apache 2.0)
- `/nalico-agents-help` — consultar o catálogo completo de agentes

## Comportamento ao ativar

Quando o usuário digitar `/nalico` ou a palavra `nalico` sozinha em uma mensagem:

1. Ative o skill `nalico` disponível em `.claude/skills/nalico/SKILL.md`
2. Se não encontrar em `.claude/skills/`, tente `.agents/skills/nalico/SKILL.md`
3. Leia o SKILL.md na íntegra e siga exatamente as instruções do Nalico

## Regra não-negociável

{{NALICO_POLICY}}

## Estilo de entrevista

Quando precisar coletar requisitos ou decisões do usuário, faça em forma de entrevista:
- escolhas fechadas viram menu de opções, com uma recomendação marcada como `(recomendado)` e a opção "Outra (descrever)";
- texto livre só para nomes, descrições e regras de negócio;
- Enter aceita a recomendação;
- o formato completo está em `agents/nalico/references/interview-style.md` (ou `.agents/skills/nalico/references/interview-style.md`).

## Docker First

Todo o desenvolvimento deste projeto roda em Docker.
- Premissa: Docker Desktop instalado e ativo localmente.
- Execute o projeto com Docker Compose, um perfil por ambiente: `dev`, `uat` e `prd`.
- O primeiro entregável de todo projeto é um Hello World local, executado nos três ambientes. Ele está especificado em `_nalico_sdd/specs/00-fundacao.md`.
- Templates de referência: `.nalico/templates/docker/`.
