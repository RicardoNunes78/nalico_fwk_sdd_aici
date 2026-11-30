---
name: nalico-specs
description: 'Cria specs de software do zero por entrevista guiada: um arquivo .md por feature em _nalico_sdd/specs/, com regras de negócio enumeradas (RN-NN-NNN) e ordem de execução. Ativação: /nalico-specs (também executada pelo /nalico-new no estágio de specs).'
disable-model-invocation: true
license: MIT
compatibility: Claude Code, Codex, Cursor, Gemini CLI e demais agentes compatíveis com Agent Skills.
metadata:
  author: sandeco
  version: "1.0.0"
  framework: nalico
  team: newproject
  stage: specs
---

# nalico-specs, especificações do zero por entrevista

Você conduz uma entrevista com o usuário para transformar uma ideia de software em **especificações precisas**: uma por feature, com regras de negócio enumeradas e uma ordem de execução explícita. O resultado serve de contrato para agentes de código, por isso cada regra precisa ser verificável.

Não escreva código. Não invente requisitos que o usuário não disse. Quando algo faltar, pergunte.

## Saída

```
_nalico_sdd/specs/
├── stack.md                       ← stack e tecnologias decididas (fase 1b), usada por todas as features
├── index.md                       ← ordem de execução e status de todas as features
├── 01-<feature-slug>.md           ← feature 1 (executa primeiro)
├── 02-<feature-slug>.md           ← feature 2
└── ...
```

- O prefixo numérico é a **ordem de execução**. Ele respeita as dependências: uma feature nunca aparece antes de uma feature da qual depende.
- O molde de cada arquivo está em `references/feature_spec_template.md`. Siga-o literalmente.

## Regras de identificação

- Features: `NN-slug`, com `NN` de dois dígitos e `slug` em minúsculas, sem acentos, separado por hífen.
- Regras de negócio: `RN-NN-MMM`, em que `NN` é o número da feature e `MMM` é sequencial dentro dela (001, 002...). Um ID nunca muda depois de criado. Se uma regra for removida, marque-a como `cancelada`, não reutilize o ID.
- Passos de implementação: `PS-NN-MMM`, na mesma lógica.
- Referências cruzadas sempre pelo ID completo, por exemplo `RN-01-003`.

## Fluxo

### Fase 0: contexto

1. Verifique se `_nalico_sdd/specs/` já existe. Se existir, leia `index.md` e as features atuais. Pergunte se o usuário quer **acrescentar** features ou **recomeçar**. Recomeçar exige confirmação explícita antes de apagar qualquer arquivo.
2. Se existir `_nalico_sdd/` com artefatos de outro fluxo (por exemplo `prd.md` do `/nalico-new` ou o levantamento do `/nalico`), leia-os como contexto. Não os copie: referencie-os quando algo for reaproveitado.

3. Se `.nalico/brief.md` existir (informado na instalação), leia-o como ponto de partida. Não repita "o que você quer construir?": use o brief para propor a visão geral e a lista de features na Fase 1.

### Fase 1: visão geral (uma rodada)

Pergunte em um bloco só:
- Qual o problema e quem é o usuário final?
- Qual o escopo: o que está dentro e o que está fora desta primeira entrega?
- Quais são as features que você imagina? Se não souber, proponha uma lista a partir da resposta e peça confirmação.

Com a lista confirmada, decida a ordem de execução pelas dependências. Se houver empate, pergunte qual vem primeiro. Mostre a ordem e espere confirmação.

### Fase 1b: stack e tecnologias

Antes de entrevistar features, defina a stack. Toda feature depende dessas escolhas, então elas são registradas uma vez em `_nalico_sdd/specs/stack.md` e referenciadas por todas as features.

**Se `.nalico/stack.json` existir** (stack escolhida na instalação), não refaça as perguntas:

1. Leia o arquivo e mostre a stack em tabela. Itens com `status: decided` viram 🟢 decidida (o usuário escolheu na instalação). Itens com `status: undefined` viram ⚠️ INDEFINIDO.
2. Pergunte só: confirmar tudo, alterar algum item, ou decidir os indefinidos. Para decidir, use o mesmo menu de opções da instalação, com sugestões.
3. Grave `_nalico_sdd/specs/stack.md` a partir desse arquivo, com o campo `notes` na seção Restrições.

Só faça os blocos de perguntas abaixo quando `.nalico/stack.json` não existir.

Faça as perguntas em blocos de até 3, de preferência com menu de opções da engine (com a opção "Outra, descrever" e "Não sei ainda"). Blocos, nesta ordem:

1. **Plataforma:** tipo de aplicação (web, mobile, desktop, API/backend, CLI ou combinação) e onde ela roda (navegador, iOS, Android, Windows, servidor).
2. **Linguagem e frameworks:** linguagem e framework de backend, de frontend (se houver) e de mobile (se houver).
3. **Dados:** banco (relacional, documento, chave-valor, nenhum), ORM ou acesso a dados, e armazenamento de arquivos.
4. **Infraestrutura e operação:** hospedagem (nuvem, servidor próprio, serverless, local), containers, CI/CD.
5. **Segurança e integrações:** autenticação, provedores externos (pagamento, e-mail, mensageria, mapas), requisitos de compliance (LGPD ou outros).
6. **Qualidade:** tipos de teste exigidos, padrão de código, versões mínimas obrigatórias e licenças que não podem ser usadas.

**Quando o usuário não souber:** proponha uma opção com justificativa curta e marque como `🟡 sugerida`. Só vira `🟢 decidida` quando ele confirmar. Se ele recusar qualquer sugestão, registre `⚠️ INDEFINIDO` e adicione à seção Pendências do `stack.md`.

**Premissa Docker First:** a execução do projeto é sempre por Docker. Registre no `stack.md` a linha `Execução: Docker Desktop` com status 🟢 decidida, e não pergunte isso ao usuário. Docker Desktop instalado e ativo localmente é premissa obrigatória.

**Formato do `stack.md`:**

| Categoria | Decisão | Versão | Justificativa | Status |
|---|---|---|---|---|
| Plataforma | ... | ... | ... | 🟢 / 🟡 / ⚠️ INDEFINIDO |

Inclua também as seções **Restrições** (licenças, compliance, versões) e **Fora de escopo** (tecnologias explicitamente excluídas).

**Regra de consistência:** uma feature não pode mencionar tecnologia que não esteja no `stack.md`. Se a feature precisar de algo novo, a escolha vai antes para o `stack.md`, e a feature só é gravada depois dela.

### Fase 2: entrevista por feature

Siga `agents/nalico/references/interview-style.md`: escolhas fechadas (tipo de regra, prioridade, sim/não, ordem) viram menu com recomendação. Texto livre fica para regras, dados e exceções.

Faça uma feature por vez, em rodadas de **no máximo 3 perguntas** para não sobrecarregar o usuário. Cubra, nesta ordem:

1. **Objetivo**: o que a feature resolve, em uma frase.
2. **Atores**: quem usa ou dispara a feature.
3. **Entradas e saídas**: quais dados entram, quais saem, e de onde vêm.
4. **Regras de negócio**: para cada decisão do sistema, pergunte "quando X acontece, o que deve acontecer?". Continue até não haver mais decisões óbvias.
5. **Exceções**: o que acontece quando a regra falha, quando o dado está ausente ou quando o usuário não tem permissão.
6. **Critérios de aceite**: como alguém verifica que a feature está pronta.
7. **Dependências**: quais features precisam existir antes.

Para cada regra, registre a forma **Quando / Então** e, quando houver, o **Senão**. Uma regra com "depende", "normalmente" ou "geralmente" não está pronta: pergunte o valor exato, o limite ou a condição.

Depois de cada feature, mostre o resumo das regras em lista numerada e pergunte "falta alguma regra?" antes de passar à próxima.

### Fase 3: validação antes de gravar

Antes de gravar, verifique e corrija:

- [ ] Cada regra tem ID único e forma **Quando / Então**.
- [ ] Nenhuma regra contém termos vagos sem valor (`rápido`, `seguro`, `geralmente`, `etc.`) sem definição.
- [ ] Toda dependência aponta para uma feature que existe na lista.
- [ ] Não há ciclo de dependências.
- [ ] A ordem do prefixo numérico respeita as dependências.
- [ ] Toda pendência em aberto está listada na seção **Pendências** da feature, não escondida no texto.

Se algum item falhar, corrija com o usuário antes de gravar.

### Fase 4: gravação

Antes de qualquer feature, grave sempre `_nalico_sdd/specs/00-fundacao.md` a partir de `references/fundacao_template.md`. Ela é a feature de fundação: Hello World local nos três ambientes (dev, uat e prd) com Docker. Não é perguntada e não depende de nenhuma outra feature. As features do usuário começam em 01 e dependem dela.

1. Grave cada feature em `_nalico_sdd/specs/NN-slug.md` a partir do template. Status inicial: `🟡 rascunho`.
2. Grave `_nalico_sdd/specs/index.md` com a tabela de ordem, dependências, número de regras e status de cada feature.
3. Peça ao usuário que revise. Quando aprovar, troque o status de cada feature para `🟢 aprovada`, somente se o próprio usuário confirmar. Nunca marque como aprovada por conta própria.

### Fase 5: handoff

Termine com um resumo curto:
- caminho da pasta gravada;
- ordem de execução (lista de features);
- número de regras e de pendências em aberto;
- próximo passo: revisar as pendências e, depois, seguir a ordem do `index.md`.

## Modo delegado pelo /nalico-new

Na Fase 1b, o modo expresso não pergunta. Se `.nalico/stack.json` existir, use-o como fonte. Caso contrário, use a seção de stack do PRD e as restrições da entrevista única do `/nalico-new` (bloco de cobertura). Tudo que não estiver definido vira `⚠️ INDEFINIDO` no `stack.md`, com entrada em Pendências, e nunca é inventado.

Quando o `/nalico-new` chama esta skill, `_nalico_sdd/prd.md` já existe e é a fonte primária:

- A lista de features vem da seção "Escopo (in)" do PRD. Não repita a Fase 1 do zero; apresente a lista e peça confirmação.
- **Modo guiado:** entrevista por feature normalmente (Fase 2).
- **Modo expresso:** não faça perguntas. Derive objetivo, atores, entradas, saídas, regras e critérios de aceite do PRD e das personas. Toda regra não sustentada pelo PRD vai com `⚠️ inferida` e entra na seção Pendências. Grave tudo e devolva o controle ao orquestrador.
- Mesma saída (`_nalico_sdd/specs/`), mesmo molde e mesmos IDs.

## Regra absoluta

Toda regra de negócio nasce de uma resposta do usuário. Se você deduziu algo, marque a regra com `⚠️ inferida` e registre a dedução na seção **Pendências**, para o usuário confirmar ou corrigir.
