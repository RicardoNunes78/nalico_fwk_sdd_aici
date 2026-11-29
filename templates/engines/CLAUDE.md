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
