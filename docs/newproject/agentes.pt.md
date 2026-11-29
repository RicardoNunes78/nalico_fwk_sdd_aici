# Os agentes do greenfield

Cinco agentes formam o time **Code New Project Agents**. O orquestrador (`/nalico-new`) conduz os outros quatro em sequência fixa. Cada agente lê o que o anterior produziu e adiciona o próprio artefato.

---

## Pipeline

```
Nalico New (orquestrador)
        │
        ▼
Ideator → Researcher → Drafter → Specs
```

Há um checkpoint `CONTINUAR` entre agentes. O orquestrador nunca avança por conta própria.

---

## 1. Nalico New (orquestrador)

**Comando:** `/nalico-new`

Lê o brief inicial (passado inline ou perguntado interativamente), salva `_nalico_sdd/newproject-brief.md`, conduz os quatro agentes funcionais em ordem fixa e grava checkpoint em `state.json#newproject_progress` após cada estágio.

Detecta re-execução: se já existe pipeline em andamento, pergunta se quer continuar, recriar ou re-executar a partir de um agente específico.

**Produz:** `_nalico_sdd/newproject-brief.md` e o estado do orquestrador em `state.json#newproject_progress`.

---

## 2. Ideator

**Comando:** `/nalico-ideator`

Brainstorm estruturado com seis perguntas divergentes: problema raiz, valor entregue, alternativas, público-alvo bruto, métricas de sucesso, premissas perigosas. Faz uma pergunta por vez (quando a engine não suporta agrupar bem), aguarda a resposta antes de seguir e nunca colapsa as perguntas em um único prompt.

**Produz:** `_nalico_sdd/ideation.md`.

---

## 3. Researcher

**Comando:** `/nalico-researcher`

Transforma o público-alvo bruto do `ideation.md` em 1 a 3 personas estruturadas com jornadas (entrada, fricção, desfecho). O usuário escolhe quantas personas; o agente só sugere com base na amplitude da descrição do público.

**Produz:** `_nalico_sdd/personas.md`.

---

## 4. Drafter

**Comando:** `/nalico-drafter`

Sintetiza ideation e personas em um PRD completo: problema, métricas de sucesso, escopo, não-objetivos, restrições, riscos, perguntas em aberto. Atua como sintetizador, não entrevistador: extrai tudo que consegue das duas fontes e faz no máximo duas perguntas de cobertura para preencher os gaps mais críticos. O que ficar indefinido é marcado com `🟡 [INDEFINIDO, validar com usuário]`.

**Produz:** `_nalico_sdd/prd.md`.

---

## 5. Specs por feature

**Comando:** `/nalico-specs`

Entrevista o usuário feature por feature e escreve uma spec por feature, com regras de negócio numeradas (`RN-NN-MMM`, na forma *Quando / Então / Senão*), critérios de aceite, passos de implementação e ordem de execução. Cada regra vem de uma resposta do usuário; o que o agente precisou inferir fica marcado com `⚠️ inferida` e listado em Pendências.

Roda avulso ou como etapa de specs do `/nalico-new`. No modo guiado faz perguntas. No modo expresso roda sem perguntas: deriva as features do PRD e marca as regras inferidas.

**Produz:** `_nalico_sdd/specs/NN-<feature>.md` (uma por feature) e `_nalico_sdd/specs/index.md` (ordem de execução e status). O `/nalico-forward` lê esses arquivos.

---

## Execução manual

Você quase nunca precisa chamar um agente isolado. `/nalico-new` orquestra tudo. Mas se um agente falhou ou você quer refazer um estágio:

```
/nalico-new                    # detecta pipeline em andamento, oferece Continuar / Recriar / Re-executar
/nalico-ideator                # avulso, lê newproject-brief.md
/nalico-researcher             # avulso, lê ideation.md
/nalico-drafter                # avulso, lê ideation.md mais personas.md
/nalico-specs                  # avulso, entrevista e grava specs em _nalico_sdd/specs/
```

Cada agente avulso verifica suas próprias precondições e aborta com uma mensagem clara apontando o artefato que está faltando.
