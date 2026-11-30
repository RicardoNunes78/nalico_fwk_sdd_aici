# Roteiro de teste: /nalico-specs e o fluxo greenfield

Roteiro para validar, de ponta a ponta, o `/nalico-specs`, a delegação do `/nalico-new` e a leitura de `_nalico_sdd/specs/` pelo `/nalico-forward`. Foi escrito para ser executado num projeto de teste vazio, fora deste repositório.

## 0. Pré-requisitos

- Node.js 18.20.2 ou superior.
- Uma engine com suporte a skills. Este roteiro usa o **Claude Code**.
- Dependências do Nalico instaladas no repositório (`npm install` em `C:\_Dev\Nalico IA FWK`).

## 1. Criar o projeto de teste

Use uma pasta vazia, fora do repositório do Nalico.

```bash
mkdir C:/Dev/teste-nalico-specs
cd C:/Dev/teste-nalico-specs
git init
```

## 2. Instalar o Nalico

Rode o CLI direto do repositório, sem publicar:

```bash
node "C:/_Dev/Nalico IA FWK/bin/nalico.js" install
```

Respostas sugeridas no instalador:

| Pergunta | Resposta |
|---|---|
| Engines | Claude Code |
| Nome do projeto | `teste-nalico-specs` |
| Nome do usuário | o seu |
| Idioma do chat e dos documentos | Português |
| Agentes | todos (padrão) |

### Verificação da instalação

- [ ] `.claude/skills/nalico-specs/SKILL.md` existe.
- [ ] `.agents/skills/nalico-specs/agents/openai.yaml` existe e contém `allow_implicit_invocation: false`.
- [ ] `.claude/skills/nalico-spec-sdd/` **não** existe (foi retirado do instalador).
- [ ] `.nalico/state.json` existe.
- [ ] Nenhum arquivo do projeto fora de `.nalico/` e `_nalico_sdd/` foi criado ou alterado.

### Stack da instalação

Durante o `install`, o instalador faz as perguntas de stack (tipo de aplicação, linguagem, framework, ORM, frontend, banco, bibliotecas, hospedagem e observações). Cada pergunta tem sugestões marcadas e a opção "Ainda não decidi".

- [ ] `.nalico/stack.json` existe e contém os campos respondidos.
- [ ] Itens marcados como "Ainda não decidi" aparecem com `status: undefined`.

## 3. Cenário A: /nalico-specs direto (modo guiado)

Abra o Claude Code na pasta de teste e digite `/nalico-specs`.

### Respostas sugeridas para a entrevista

**Visão geral (rodada 1):**

- Problema: barbearias perdem clientes porque não têm agenda online e cobram manualmente.
- Usuário final: cliente da barbearia e o barbeiro.
- Escopo: agendamento online, cadastro de profissionais e cobrança no fechamento.
- Features: cadastro de profissionais, agendamento e pagamento.

**Stack (fase 1b):** o agente deve perguntar, em blocos, plataforma, linguagem e frameworks, dados, infraestrutura, segurança e integrações, e qualidade. Respostas sugeridas: web com navegador; backend em Node.js com Fastify; frontend em React; banco PostgreSQL com Prisma; hospedagem em nuvem; autenticação por e-mail e senha; pagamento via Pix por provedor externo; testes unitários com Vitest. Para testar o caminho de dúvida, responda "não sei" em infraestrutura: o agente deve sugerir uma opção marcada como 🟡 e só gravar como 🟢 depois da sua confirmação.

**Ordem esperada:** cadastro de profissionais (01), agendamento (02), pagamento (03). O agendamento depende do cadastro, e o pagamento depende do agendamento.

**Entrevista por feature:** responda com regras concretas. Exemplos:

- Cadastro: "Quando um profissional é cadastrado sem horário de trabalho, o sistema não deve liberar agendas para ele."
- Agendamento: "Quando o cliente escolhe um horário livre, o horário fica reservado por 10 minutos até a confirmação."
- Pagamento: "Quando o atendimento é marcado como concluído, o valor é cobrado no cartão cadastrado."

Para testar a validação, responda uma vez com algo vago, por exemplo "o sistema deve ser rápido". O esperado é o agente pedir um valor concreto.

### O que observar

- [ ] O agente faz a visão geral antes de entrevistar as features.
- [ ] A fase de stack acontece antes das features, em blocos, e cada bloco tem a opção "Não sei ainda".
- [ ] Tecnologia não sabida é sugerida como 🟡 e só vira 🟢 depois da sua confirmação.
- [ ] Ele propõe a ordem e pede confirmação antes de gravar.
- [ ] As perguntas por feature vêm em grupos de no máximo 3.
- [ ] A resposta vaga é contestada, e não aceita sem valor.
- [ ] Ao final, o status das features é `🟡 rascunho`, e nenhuma está como aprovada sem a sua confirmação.

### Arquivos esperados

- `_nalico_sdd/specs/01-cadastro-profissionais.md`
- `_nalico_sdd/specs/02-agendamento.md`
- `_nalico_sdd/specs/03-pagamento.md`
- `_nalico_sdd/specs/stack.md`
- `_nalico_sdd/specs/index.md`

Cada feature deve ter a seção `2. Stack aplicável`, usando só tecnologias de `stack.md`.

Valide com o verificador:

```bash
python "C:/_Dev/Nalico IA FWK/scripts/check-specs.py" _nalico_sdd/specs
```

Resultado esperado: exit 0, sem erros. Avisos são aceitáveis, desde que sejam pendências reais.

## 4. Cenário B: /nalico-new com delegação

Este cenário testa se o `/nalico-new` chama o `/nalico-specs` no estágio certo. Use outra pasta de teste, para não misturar os artefatos.

1. Digite `/nalico-new` e escolha o modo **guiado**.
2. Informe o brief: "Sistema de agendamento para barbearia, com cadastro de profissionais, agendamento e pagamento."
3. A cada checkpoint, digite `CONTINUAR`, até chegar ao estágio de specs.

### O que observar

- [ ] No estágio de specs, o `/nalico-new` executa o `/nalico-specs`, e **não** o antigo `nalico-spec-sdd`.
- [ ] `_nalico_sdd/prd.md` é usado como fonte: a lista de features vem da seção "Escopo (in)".
- [ ] O `state.json` registra `stage: spec-sdd` durante a etapa, e `done` no final.
- [ ] Os arquivos são gravados em `_nalico_sdd/specs/`, e não em `_nalico_sdd/sdd/`.

### Modo expresso (opcional)

Repita com `/nalico-new expresso "<brief>"`. Depois do `INICIAR`:

- [ ] Não há perguntas durante a etapa de specs.
- [ ] Regras que não estão no PRD aparecem marcadas com `⚠️ inferida`.
- [ ] Cada regra inferida está listada na seção Pendências da feature.

Rode o verificador nos dois casos.

## 5. Cenário C: /nalico-forward lendo as specs

Pré-requisito: o Cenário A ou B concluído.

1. Digite `/nalico-forward` sem aprovar nenhuma spec.
   - [ ] O forward avisa que a feature 01 está em rascunho e pede confirmação. Não avança sozinho.
2. Edite `01-cadastro-profissionais.md` e troque `Status` para `🟢 aprovada`, resolvendo as pendências.
3. Digite `/nalico-forward` de novo.
   - [ ] A feature 01 é escolhida, porque é a primeira aprovada da ordem.
   - [ ] A feature 02 não é escolhida antes da 01, por causa da dependência.
   - [ ] O `requirements.md` gerado cita as regras `RN-01-NNN` da spec como âncora.

## 6. Cenário D: verificador contra defeitos

Para confirmar que o verificador pega erros reais, edite uma cópia de uma spec e introduza defeitos:

- [ ] Duplique um ID de regra. Esperado: `✗ ID duplicado`.
- [ ] Remova uma linha `**Então:**`. Esperado: `✗ falta **Quando:** ou **Então:**`.
- [ ] Mude `Depende de` para uma feature inexistente. Esperado: `✗ depende de ..., que não existe`.
- [ ] Mude o `Status` para `pendente`. Esperado: `✗ status inválido`.

Depois de corrigir, o verificador deve voltar a sair com exit 0.

## 7. Critério de aprovação

O teste passa quando todos os itens acima estiverem marcados, sem exceções. Qualquer falha deve ser registrada com o texto da resposta da engine e o conteúdo do arquivo gerado, para que o defeito possa ser reproduzido.

## 8. Limitações conhecidas deste roteiro

- O comportamento do agente é não determinístico. Textos exatos das perguntas podem variar, mas as verificações acima dependem de estrutura, não de redação.
- O verificador valida a estrutura dos arquivos. Ele não confere se as regras fazem sentido de negócio. Esse julgamento é humano.
- O roteiro não cobre a instalação via `npx nalico` publicada, porque o pacote ainda não foi publicado no npm.
