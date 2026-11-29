# Os agentes do Forward

Onze agentes formam o time **Code Forward Agents**. O orquestrador (`/nalico-forward`) detecta o estágio físico da feature ativa e sugere o próximo skill. Os outros dez cobrem o ciclo de vida da ideia em texto livre até o código em execução, e daí de volta para a extração.

O orquestrador roda em **dois cenários**: evolução de legado com `_nalico_sdd/` populado, ou greenfield, sem extração ainda. Em ambos os casos prepara as pastas e nunca bloqueia o pipeline.

---

## Pipeline

```
Nalico Forward (orquestrador, ponto de entrada opcional)
        │
        ▼
Requirements → Clarify → Quality → Plan → To-Do → Audit → Coding → Sync
                (opcional)  (opcional)             (opcional)          (opcional)

Principles e Resume rodam fora desse fluxo linear.
```

Há um checkpoint `CONTINUAR` entre agentes. Cada skill verifica suas próprias precondições e se recusa a rodar se um predecessor obrigatório está ausente. `nalico-coding` é o mais rigoroso: aborta a menos que `_nalico_sdd/` tenha uma âncora de contexto, seja o par de legado `architecture.md` + `domain.md` (do `/nalico`), seja o par greenfield `prd.md` + pelo menos uma spec em `sdd/` (do `/nalico-new`), para manter a ponte specs-código sólida.

---

## 1. Nalico Forward (orquestrador)

**Comando:** `/nalico-forward`

Olha `.nalico/state.json` e `_nalico_forward/<feature>/` para detectar o estágio físico inspecionando os artefatos no disco (não metadados). Sugere o próximo skill, nunca executa automaticamente: toda transição termina com pedido de `CONTINUAR`.

Detecta greenfield (sem `_nalico_sdd/`), cria as pastas que `/nalico` criaria e deixa o pipeline rodar sem bloqueio.

**Produz:** nada por conta própria. Apenas roteia.

---

## 2. Requirements

**Comando:** `/nalico-requirements`

Transforma uma ideia em texto livre ("quero que o usuário exporte faturas em PDF") em um `requirements.md` completo, ancorado em `_nalico_sdd/architecture.md`, `domain.md`, `state-machines.md` e no glossário. Marca pontos abertos com `[DOUBT]`, lista gaps e registra a feature em `.nalico/active-requirements.json`.

Detecta features em andamento: se outra estiver ativa, pergunta ao usuário se quer continuar, rodar em paralelo (pausando a anterior) ou abandonar. Nunca decide sozinho.

**Produz:** `requirements.md` e entrada em `active-requirements.json`.

---

## 3. Clarify

**Comando:** `/nalico-clarify`

Gera até cinco perguntas direcionadas para resolver marcadores `[DOUBT]`, frases vagas ("provavelmente", "talvez") e gaps óbvios. Perguntas são múltipla escolha ou resposta curta, nunca abertas. As respostas são integradas de volta em `requirements.md` sob uma seção `## Clarifications` datada.

**Produz:** edições in-place em `requirements.md`.

---

## 4. Quality

**Comando:** `/nalico-quality`

Auditor read-only de clareza textual. Pergunta: *esse texto está bom o suficiente para planejar em cima sem retrabalho?*. Categorias: clareza, completude, terminologia, cobertura de cenários, edge cases, jargão, soluções implícitas, alinhamento com `principles.md`. Veredito: Aprovado, Aprovado com ressalvas ou Reprovado. Não verifica testes de implementação.

**Produz:** `audit/requirements-audit.md`.

---

## 5. Plan

**Comando:** `/nalico-plan`

O arquiteto da evolução. Traduz requirements em uma proposta técnica concreta expressa como **delta sobre o legado**, nunca uma re-arquitetura completa. Cada decisão carrega um marcador de confiança (🟢 evidência forte, 🟡 parcial ou baseada em premissas aceitas, 🔴 fraca). Conflitos com `principles.md` são sinalizados, mas nunca silenciosamente sobrescritos.

**Produz:** `roadmap.md`, `investigation.md`, `data-delta.md`, `onboarding.md`, `interfaces/*` (um arquivo por contrato externo afetado).

---

## 6. To-Do

**Comando:** `/nalico-to-do`

Decompõe o roadmap em ações atômicas distribuídas em cinco fases fixas: Preparação, Testes, Core, Integração, Polimento. Cada ação recebe ID estável (`T001`, `T002`, ..., nunca reciclados), dependências explícitas, arquivo alvo, marcador de confiança herdado e flag `[//]` quando pode rodar em paralelo com irmãs.

**Produz:** `actions.md`.

---

## 7. Audit

**Comando:** `/nalico-audit`

Cross-check read-only entre requirements, roadmap e actions. Achados são reportados com severidade (CRITICAL, HIGH, MEDIUM, LOW), agrupados em quatro eixos: cobertura, consistência, coerência com o legado (`_nalico_sdd/domain.md`, `architecture.md`) e sanidade do grafo de actions (sem ciclos, tarefas paralelas não compartilham arquivos). O skill nunca edita os documentos analisados, mesmo se o usuário pedir.

**Produz:** `audit/cross-check.md`.

---

## 8. Coding

**Comando:** `/nalico-coding`

O executor. Percorre `actions.md` fase por fase, respeita o paralelismo `[//]` e as dependências, vira checkboxes de `[ ]` para `[X]` apenas em sucesso e adiciona uma linha por action em `progress.jsonl`. Ao concluir (total ou parcial), escreve duas trilhas para a próxima execução do Discovery:

- `legacy-impact.md`: quais arquivos do legado foram tocados.
- `regression-watch.md`: invariantes que devem permanecer verdadeiros na próxima extração nalico.

**Produz:** código fonte, checkboxes atualizados em `actions.md`, `progress.jsonl`, `legacy-impact.md`, `regression-watch.md`.

---

## 9. Add

**Comando:** `/nalico-add`

O emendador. Depois que uma feature é entregue, sempre aparecem ajustes de minuto: trocar um texto, aumentar um título, colocar um loading, corrigir um espaçamento. Rodar o pipeline forward inteiro para isso é caro demais, e pedir direto no chat deixa a spec atrás do código. O `/nalico-add` fecha esse intervalo: registra a emenda na spec da feature ativa e implementa no mesmo passo, nessa ordem.

Recusar é parte do trabalho. Duas travas rodam antes de qualquer escrita. A **trava de tamanho** recusa o que exigir dependência nova, mudança de schema ou de contrato de API, superfície pública nova, ou alteração em caminho de autenticação, permissão ou pagamento. A **trava de pertencimento** recusa o que não for sobre o que a feature ativa entregou, medido pela tabela de arquivos afetados do `legacy-impact.md` e pelo objetivo declarado no `requirements.md`. Qualquer uma que trave e o skill aponta `/nalico-requirements` sem escrever uma linha.

Emendas recebem IDs `E001`, `E002`, ... e entram numa seção `## Emendas`. As ações que ele acrescenta no `actions.md` nascem fechadas `[X]`, para o `/nalico-sync` nunca alertar sobre trabalho que já terminou.

**Produz:** entradas em `## Emendas` no `requirements.md` e no `actions.md`, código fonte, linhas novas em `legacy-impact.md` e em `progress.jsonl`.

**Exige:** uma feature ativa em `.nalico/active-requirements.json` e um `legacy-impact.md` vindo do `/nalico-coding`.

---

## 10. Sync

**Comando:** `/nalico-sync`

O passo de convergência. Entre uma entrega do ciclo forward e a próxima re-extração completa do `/nalico`, o `_nalico_sdd/` fica defasado: o código já mudou, mas `architecture.md` e `domain.md` continuam descrevendo o sistema anterior. O Sync fecha esse intervalo destilando a feature entregue em um **adendo**, para que quem ler a extração depois — humano ou agente — enxergue o sistema como ele está hoje.

Ele lê `legacy-impact.md` (obrigatório, fonte principal do delta), `regression-watch.md`, `requirements.md` e `progress.jsonl`, e detecta o cenário automaticamente: legado (`architecture.md` + `domain.md` presentes) ou greenfield (`prd.md` + specs em `sdd/`). Se `actions.md` ainda tiver ações `[ ]` abertas, ele não decide sozinho: apresenta um menu (sincronizar parcial agora, ou aguardar o `/nalico-coding` fechar tudo).

O adendo carrega uma seção `## Vigência` e aponta para as seções da extração que ficaram defasadas, sem nunca editá-las. A próxima re-extração completa o marca como superado.

**Produz:** `_nalico_sdd/addenda/<feature-id>-<short-name>.md`. Os artefatos originais da extração ficam intocados.

**Exige:** uma feature ativa em `.nalico/active-requirements.json` e um `legacy-impact.md` vindo do `/nalico-coding`.

---

## 11. Principles

**Comando:** `/nalico-principles`

Gerencia regras duráveis do projeto em `.nalico/principles.md`, separadas dos requirements de feature. Princípios são raros (tipicamente menos que uma vez por mês), usam algarismos romanos (I, II, III, ...) que nunca são reciclados e mudanças são rastreadas em uma seção de histórico. Quando um princípio muda, o skill emite um relatório de impacto (`principles-impact-YYYYMMDD.md`) sugerindo ajustes em templates. O humano aplica, o skill nunca reescreve templates automaticamente.

**Produz:** `.nalico/principles.md` e `principles-impact-YYYYMMDD.md` em cada mudança.

---

## 12. Resume

**Comando:** `/nalico-resume`

Troca a feature ativa por uma de `paused-features`. Detecta o estágio físico de cada feature pausada, mostra entradas órfãs (pasta deletada manualmente) e nunca cria features novas.

**Produz:** swap in-place de `active-requirements.json`. Nenhum artefato de feature é tocado.

---

## Execução manual

`/nalico-forward` é o ponto de entrada recomendado quando você não lembra onde a feature ativa parou. Mas cada skill pode ser ativado avulso:

```
/nalico-forward                 # detecta estágio e sugere próximo skill
/nalico-requirements <ideia>    # nova feature a partir de ideia em texto livre
/nalico-clarify                 # resolve marcadores [DOUBT] em requirements.md
/nalico-quality                 # audita clareza textual (read-only)
/nalico-plan                    # delta sobre legado a partir de requirements.md
/nalico-to-do                   # ações atômicas a partir de roadmap.md
/nalico-audit                   # cross-check entre os três docs (read-only)
/nalico-coding                  # executa actions.md
/nalico-add <ajuste>            # emenda curta na feature entregue
/nalico-sync                    # converge a feature entregue em _nalico_sdd/addenda/
/nalico-principles              # gerencia regras duráveis
/nalico-resume                  # troca por uma feature pausada
```

Hooks declarados em `.nalico/hooks.yml` (slots `before-<stage>` e `after-<stage>`) se aplicam em toda transição.
