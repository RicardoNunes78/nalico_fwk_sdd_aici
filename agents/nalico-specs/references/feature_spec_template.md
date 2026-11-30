# Feature NN: <Nome da feature>

**Status:** 🟡 rascunho
**Ordem de execução:** NN de TOTAL
**Depende de:** <lista de IDs de features, ou "nenhuma">
**Ver também:** [index](index.md) · [stack](stack.md)

## 1. Objetivo

<Uma frase: o que esta feature resolve e para quem.>

## 2. Stack aplicável

Somente tecnologias já decididas em [stack.md](stack.md). Se faltar alguma, coloque em Pendências, não invente.

- <categoria>: <tecnologia e versão, conforme stack.md>

## 3. Atores

- <ator>: <o que faz nesta feature>

## 4. Entradas e saídas

| Dado | Tipo | Origem | Obrigatório |
|------|------|--------|-------------|
| <nome> | <tipo> | <usuário / outra feature / sistema externo> | sim / não |

Saídas: <o que a feature produz e para quem>

## 5. Regras de negócio

Cada regra segue a forma **Quando / Então**, com **Senão** quando houver.

### RN-NN-001: <título curto>
- **Quando:** <condição observável>
- **Então:** <resultado verificável>
- **Senão:** <resultado alternativo, se houver>
- **Origem:** entrevista, <rodada>

### RN-NN-002: <título curto>
- **Quando:** <...>
- **Então:** <...>

<Regras canceladas ficam aqui com status, sem remover o ID:>
### RN-NN-003: <título> (cancelada)
- Motivo do cancelamento: <...>

## 6. Critérios de aceite

- [ ] <critério verificável, ligado a uma ou mais regras, por exemplo "RN-NN-001 é verdadeira quando...">

## 7. Ordem de execução

Passos que um agente deve seguir para implementar esta feature, na sequência. Cada passo cita as regras que cobre.

1. **PS-NN-001**: <ação> (cobre RN-NN-001)
2. **PS-NN-002**: <ação> (cobre RN-NN-002, depende de PS-NN-001)

## 8. Pendências

Itens que precisam de resposta do usuário antes de a feature ser aprovada.

- [ ] <pergunta ou dedução a confirmar> (relacionada a RN-NN-00X)

## 9. Histórico

| Data | Mudança | Origem |
|------|---------|--------|
| <AAAA-MM-DD> | criação | entrevista inicial |
