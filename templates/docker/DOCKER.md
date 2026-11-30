# Execução com Docker

**Premissa:** Docker Desktop instalado e ativo na máquina.

| Ambiente | Comando | Endereço |
|---|---|---|
| Desenvolvimento (dev) | `docker compose --profile dev up --build` | http://localhost:8080 |
| Homologação (uat) | `docker compose --profile uat up --build` | http://localhost:8081 |
| Produção (prd) | `docker compose --profile prd up --build` | http://localhost:8082 |

Cada ambiente usa seu arquivo `.env.<ambiente>`. Segredos não vão nesses arquivos: use variáveis do ambiente ou um cofre de segredos.

Para parar: `docker compose --profile <ambiente> down`.
