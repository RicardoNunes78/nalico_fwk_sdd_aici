# Code Forward Agents

O Team **Code Forward Agents** pega as specs produzidas pela descoberta e conduz a evolução: de uma ideia livre até código rodando, sempre ancorado nos artefatos do legado já extraídos pelo Nalico.

Marcado por padrão no instalador.

---

## Pipeline

```
/nalico-forward         (orquestrador, detecta o estágio e sugere o próximo skill)
        │
        ▼
/nalico-requirements
        │
        ▼
/nalico-clarify           (opcional, esclarece ambiguidade)
        │
        ▼
/nalico-plan            (abordagem técnica como delta sobre o legado)
        │
        ▼
/nalico-to-do           (tarefas atômicas, IDs, dependências, paralelismo)
        │
        ▼
/nalico-audit           (opcional, cross-check requirements x roadmap x actions)
/nalico-quality         (opcional, qualidade textual do requirements)
        │
        ▼
/nalico-coding          (executa actions.md em código)
        │
        ▼
/nalico-add             (opcional e repetível, emenda curta: spec primeiro, depois código)
        │
        ▼
/nalico-sync            (opcional, converge a entrega em _nalico_sdd/addenda/)
```

`/nalico-forward` é o ponto de entrada opcional do ciclo: olha o estado atual e diz qual o próximo skill. Útil quando você não lembra onde parou.
`/nalico-principles` roda separado, gerencia princípios duradouros do projeto.
`/nalico-resume` troca a feature ativa por uma pausada.

---

## Agentes

| Agente | Stage | Função |
|--------|-------|--------|
| `nalico-forward` | orchestrator | Detecta o estágio físico da feature ativa em `_nalico_forward/` e sugere o próximo skill do ciclo. Não escreve artefatos, só roteia. |
| `nalico-requirements` | requirements | Transforma uma ideia livre em `requirements.md` completo, ancorado nos artefatos da pipeline reversa. |
| `nalico-clarify` | clarify | Até cinco perguntas dirigidas para resolver pontos abertos do `requirements.md` e integrar as respostas. |
| `nalico-plan` | plan | Esboça a abordagem técnica como delta sobre o legado: roadmap, investigation, data-delta, onboarding, interfaces. |
| `nalico-to-do` | to-do | Decompõe o roadmap em ações atômicas com IDs estáveis, dependências e marcador de paralelismo. |
| `nalico-audit` | audit | Auditor estritamente leitor: contradições e lacunas entre requirements, roadmap e actions, severidade reportada. |
| `nalico-quality` | quality | Revisa a clareza da escrita do `requirements.md`. Não verifica testes de implementação. |
| `nalico-coding` | coding | Executa `actions.md` em código real, atualiza checkboxes e deixa `legacy-impact.md` e `regression-watch.md`. |
| `nalico-add` | add | Opcional e repetível, depois do coding. Emenda curta na feature entregue: registra em `## Emendas` no `requirements.md` e implementa no mesmo passo. Recusa o que exigir dependência nova, mudança de schema ou contrato, superfície pública nova, caminho de auth, ou o que estiver fora do escopo da feature ativa. |
| `nalico-sync` | sync | Opcional, depois do coding. Destila a feature entregue em um adendo em `_nalico_sdd/addenda/`, mantendo a extração representativa até a próxima re-extração. Não edita os artefatos originais. |
| `nalico-principles` | principles | Cria e mantém princípios duradouros do projeto, separados dos requisitos de cada feature. |
| `nalico-resume` | resume | Retoma uma feature pausada listada em `paused-features` de `active-requirements.json`. |

---

## Onde os artefatos vão parar

Cada feature mora em sua própria pasta sob `_nalico_forward/`. O caminho exato sai do campo `forward_folder` em `.nalico/state.json`.

Os Code Forward Agents jamais tocam no código legado sem supervisão, nem editam os artefatos do Discovery Team. Consomem as saídas de Discovery e escrevem dentro da pasta forward.

A única exceção é o `/nalico-sync`, que escreve em `_nalico_sdd/addenda/` — uma pasta nova, criada só para os adendos pós-entrega. Os artefatos originais da extração (`architecture.md`, `domain.md`, specs) continuam intocados; o adendo apenas aponta para as seções que ficaram defasadas.
