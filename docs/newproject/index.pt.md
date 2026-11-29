# Code New Project Agents

O time **Code New Project Agents** é a contraparte greenfield do time de Descoberta. Enquanto o Discovery responde *o que o legado existente faz?*, o time de Projeto Novo responde *o que vamos construir do zero e quais specs comprovam isso?*.

O pipeline parte de uma ideia em uma linha e chega a um conjunto completo de specs SDD, prontas para entrar no ciclo dos Code Forward Agents.

Pré-marcado no instalador.

---

## Quando usar

Você tem uma ideia, mas ainda não tem código. Pode ser uma frase ("quero que o usuário exporte faturas em PDF"), pode ser um parágrafo. Você quer pensar o produto antes de abrir a IDE: validar o problema, desenhar as personas, escrever um PRD e quebrar o PRD em specs SDD que um agente de IA consiga implementar.

Ative com:

```
/nalico-new
```

O `/nalico-new` tem dois modos de execução:

- **Guiado** (padrão): o orquestrador coleta o brief, conduz os quatro agentes funcionais em ordem fixa, salva checkpoint entre cada um e pede `CONTINUAR` antes de avançar. Termina nas specs SDD, com handoff para `/nalico-forward`.
- **Expresso**: ative com `/nalico-new expresso "<sua ideia>"` ou escolha no menu inicial. Todas as perguntas são concentradas em uma entrevista única no início; depois do `INICIAR`, o pipeline roda sem paradas e, ao concluir as specs, emenda automaticamente no ciclo forward (`requirements → plan → to-do → coding`) até o código implementado. Dúvidas que surgirem no caminho são registradas com selo 🟡 para revisão posterior, sem interromper o fluxo.

Se a sessão for interrompida, em qualquer modo, basta digitar `/nalico-new` de novo: ele lê `state.json#newproject_progress` e retoma exatamente de onde parou, respeitando o modo salvo.

---

## Pipeline

```
/nalico-new              (orquestrador)
       │
       ▼
/nalico-ideator          → _nalico_sdd/ideation.md
       │
       ▼ CONTINUAR
/nalico-researcher       → _nalico_sdd/personas.md
       │
       ▼ CONTINUAR
/nalico-drafter          → _nalico_sdd/prd.md
       │
       ▼ CONTINUAR
/nalico-specs              → _nalico_sdd/specs/NN-<feature>.md + index.md
       │
       ├── guiado: handoff, sugere /nalico-forward
       │
       ▼ expresso: continua sem parar
/nalico-requirements → /nalico-plan → /nalico-to-do → /nalico-coding
       │
       ▼
código implementado em _nalico_forward/<NNN>-<feature>/
```

No modo expresso as pausas `CONTINUAR` do diagrama não existem: a única confirmação é o `INICIAR` da entrevista inicial.

O agente Nalico Specs entrevista você feature por feature e escreve uma spec por feature em `_nalico_sdd/specs/`. Cada spec tem regras de negócio numeradas (`RN-NN-NNN`, *Quando / Então / Senão*), critérios de aceite, passos de implementação e ordem de execução; o `index.md` lista a ordem. É a etapa de specs do `/nalico-new`, e o `/nalico-forward` lê esses arquivos.

---

## Onde os artefatos ficam

O time escreve apenas dentro de `_nalico_sdd/` (a mesma pasta usada pelo Discovery). Specs greenfield convivem com specs de legado sem conflito porque os nomes dos arquivos são distintos.

```
<seu-projeto>/
└── _nalico_sdd/
    ├── newproject-brief.md      (orquestrador)
    ├── ideation.md              (Ideator)
    ├── personas.md              (Researcher)
    ├── prd.md                   (Drafter)
    └── specs/
        ├── index.md         (Nalico Specs)
        └── NN-<feature>.md  (Nalico Specs)
```

O estado do orquestrador fica em `.nalico/state.json` sob a chave `newproject_progress`, com `mode` (guiado ou expresso), `stage`, `started_at`, `last_checkpoint_at`, `completed_stages` e o `brief` truncado. No modo expresso, `stage` também percorre os estágios `forward-requirements`, `forward-plan`, `forward-todo` e `forward-coding`, e a feature gerada vive em `_nalico_forward/`.

---

## Re-execução

Quando o pipeline já está em andamento e você digita `/nalico-new` de novo, o orquestrador detecta o `stage` salvo e oferece quatro opções:

1. **Continuar de onde parou** (recomendado)
2. **Recriar tudo do zero** (sobrescreve artefatos, exige confirmação explícita)
3. **Re-executar a partir de um agente específico** (submenu com os quatro agentes)
4. **Cancelar**

O orquestrador nunca decide sozinho: toda sobrescrita exige `sim` explícito.

---

## Próximos passos

- [Os agentes do greenfield](agentes.md): o que cada agente faz, entradas e saídas.
- [Code Forward Agents](../forward/index.md): o próximo passo natural depois que as specs são aprovadas.
