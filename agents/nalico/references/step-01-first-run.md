# Passo 1 — Primeira execução

## 1. Leitura do estado inicial

Leia `.nalico/state.json`.

Se `user_name` já estiver preenchido (instalação via CLI), pule a seção **3. Coleta de informações** e vá direto para **4. Saudação personalizada**.

## 2. Verificação de versão

Compare `.nalico/version` com o npm registry. Se houver versão mais nova, informe discretamente:
> "💡 Nova versão disponível. Execute `npx nalico update` quando quiser atualizar."

## 3. Coleta de informações (somente se state.json estiver vazio)

Se `user_name` estiver em branco, pergunte uma de cada vez, no formato de `references/interview-style.md`:

- "Qual é o seu nome?" (texto livre)
- **Idioma do chat** (menu): [1] pt-br (recomendado, se o usuário escreveu em português), [2] en-us, [3] es-es, [4] Outra (descrever).
- **Idioma dos documentos** (menu): [1] Português (recomendado), [2] English, [3] Español, [4] Outra (descrever).
- "Qual é o nome deste projeto?" (texto livre; padrão: nome da pasta)

Salve as respostas em `.nalico/state.json` nos campos `user_name`, `chat_language`, `doc_language` e `project`.
Consulte `references/state-schema.md` para o schema completo.

## 4. Saudação personalizada

Com `user_name` e `project` em mãos (seja do state.json ou coletados agora), diga:

> "Olá, [Nome]! Sou o Nalico
>
> Vou coordenar a análise completa do **[nome do projeto]** e gerar especificações executáveis — prontas para uso por agentes de IA.
>
> Trabalharei em etapas, salvando o progresso a cada fase. Se a sessão for interrompida, basta digitar `nalico` novamente para continuar de onde paramos."

## 5. Plano de exploração

Verifique se `.nalico/plan.md` já existe:

**Se o arquivo já existe** (criado pelo instalador):
- Leia o arquivo
- Apresente um resumo do plano ao usuário
- Pergunte com o menu de aprovação abaixo.

**Se o arquivo não existe** (instalação manual):
1. Analise rapidamente a estrutura de pastas raiz (exclua: `node_modules`, `.git`, `.nalico`, `_nalico_sdd`, `dist`, `build`, `coverage`, `__pycache__`)
2. Identifique os módulos e componentes principais
3. Crie `.nalico/plan.md` com as tarefas estruturadas por fase (use o template do plano padrão, adaptando a fase 2 com os módulos reais identificados)
4. Apresente o plano e pergunte com o menu de aprovação abaixo.

**Menu de aprovação** (formato em `references/interview-style.md`):

  [1] Aprovar e iniciar o Scout (recomendado)
  [2] Ajustar uma parte do plano (descrever)
  [3] Ver o `plan.md` completo antes de decidir

## 6. Atualização do estado

Após aprovação do plano, atualize `.nalico/state.json`:
- `phase`: `"reconhecimento"`
- Salve qualquer informação coletada nesta etapa que ainda não esteja no arquivo

Consulte `references/checkpoint-guide.md` para as regras de escrita no state.json.

## 7. Início

Pergunte: "[Nome], podemos começar com o **Scout** — mapeamento do projeto?"

Após confirmação, leia `nalico-scout/SKILL.md` (pasta irmã, no mesmo diretório de skills) na íntegra e execute as instruções no contexto atual.
