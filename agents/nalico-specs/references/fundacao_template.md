# Feature 00: Fundação (Docker e Hello World)

**Status:** 🟢 decidida (premissa do framework, não perguntada)
**Ordem de execução:** 00 de TOTAL
**Depende de:** nenhuma
**Ver também:** [index](index.md) · [stack](stack.md)

## 1. Objetivo

Todo projeto começa executando um Hello World local em três ambientes (dev, uat e prd), usando Docker. Esta feature é pré-requisito de todas as outras: nenhuma feature começa antes dela estar pronta.

## 2. Stack aplicável

- Execução: Docker Desktop, instalado e ativo localmente (premissa obrigatória, Docker First)
- Orquestração local: Docker Compose, com um perfil por ambiente
- Imagem base: nginx (hello world), substituída pela stack do projeto nas features seguintes

Artefatos a gerar, copiados de `.nalico/templates/docker/`:

- `Dockerfile`
- `compose.yaml`
- `.env.dev`, `.env.uat` e `.env.prd` (sem segredos)
- `app/index.html.template` e `app/40-render-hello.sh` (gera a página com o ambiente atual)
- `DOCKER.md` (instruções de execução)

## 3. Ambientes

| Ambiente | Perfil | Porta local | Finalidade |
|---|---|---|---|
| Desenvolvimento | `dev` | 8080 | Trabalho diário do time |
| Homologação (UAT) | `uat` | 8081 | Validação funcional antes da produção |
| Produção | `prd` | 8082 | Ambiente produtivo |

## 4. Regras de negócio

### RN-00-001: Hello World local em cada ambiente
- **Quando:** o usuário executa `docker compose --profile <ambiente> up --build`
- **Então:** a página de hello world responde em `http://localhost:<porta>` e mostra o nome do ambiente
- **Senão:** se o Docker Desktop não estiver ativo, o comando falha e a execução deve orientar a iniciá-lo

### RN-00-002: Configuração separada por ambiente
- **Quando:** um ambiente é iniciado
- **Então:** ele usa somente o arquivo `.env.<ambiente>` correspondente
- **Senão:** nenhum ambiente lê variáveis de outro

### RN-00-003: Segredos fora do repositório
- **Quando:** qualquer ambiente precisa de credenciais
- **Então:** as credenciais vêm de variáveis de ambiente ou de um cofre de segredos, nunca de arquivos versionados
- **Senão:** o projeto não pode ser promovido para uat ou prd

## 5. Critérios de aceite

- [ ] `docker compose --profile dev up --build` sobe e responde em http://localhost:8080 com "Hello, World!" e "dev"
- [ ] `docker compose --profile uat up --build` sobe e responde em http://localhost:8081 com "uat"
- [ ] `docker compose --profile prd up --build` sobe e responde em http://localhost:8082 com "prd"
- [ ] Nenhum arquivo `.env.*` contém segredo

## 6. Ordem de execução

1. **PS-00-001**: copiar os artefatos de `.nalico/templates/docker/` para a raiz do projeto (cobre RN-00-001, RN-00-002)
2. **PS-00-002**: executar o perfil `dev` e verificar http://localhost:8080 (cobre RN-00-001, depende de PS-00-001)
3. **PS-00-003**: executar `uat` e `prd` com a mesma verificação (cobre RN-00-001, depende de PS-00-002)
4. **PS-00-004**: confirmar que os `.env.*` não têm segredos (cobre RN-00-003)

## 7. Pendências

- [ ] Nenhuma pendência de origem: esta feature é padrão do framework.

## 8. Histórico

| Data | Mudança | Origem |
|------|---------|--------|
| <AAAA-MM-DD> | criação automática | premissa Docker First |
