# Estilo de entrevista do Nalico

Regra compartilhada por todos os agentes que coletam requisitos, decisões ou preferências do usuário. Vale para `/nalico`, `/nalico-specs`, `/nalico-new` e demais skills com perguntas.

## 1. Quando usar menu

Use menu de opções sempre que a resposta couber em um conjunto fechado: nível de detalhe, idioma, sim/não, tipo, prioridade, organização, ordem, escolha de tecnologia.

Use texto livre apenas para dados que não têm conjunto fechado: nomes, descrições, regras de negócio, restrições específicas.

## 2. Formato padrão

Toda pergunta de menu segue este formato:

```
<Pergunta>

  [1] <opção recomendada> (recomendado)
      <uma linha com o motivo>
  [2] <alternativa>
  [3] <alternativa>
  [4] Outra (descrever)
  [5] Não sei: eu decido com a recomendação

Enter aceita a opção [1].
```

Regras:

- **Sempre uma recomendação**, marcada com `(recomendado)`, com um motivo de uma linha.
- **Enter aceita a recomendação.** Quem pressiona Enter sem pensar recebe a melhor escolha, não uma escolha arbitrária.
- **"Outra (descrever)"** sempre que o conjunto pode não cobrir o caso.
- **"Não sei"** aplica a recomendação e registra a escolha como `🟡 sugerida`, para confirmação posterior.
- Se a engine tiver menu interativo nativo (por exemplo, a ferramenta de perguntas do Claude Code), use-o com as mesmas opções. Sem menu nativo, use a lista numerada acima.

## 3. Ritmo

- Uma pergunta por vez em confirmações (aprovar plano, confirmar ação).
- Até três perguntas relacionadas em um bloco, em entrevistas de requisitos.
- Nunca faça pergunta aberta quando existe um conjunto fechado plausível.

## 4. Registro

- Salve a resposta no campo correspondente do estado ou do artefato, junto com o nível de confirmação: `🟢` decidida pelo usuário, `🟡` sugerida ou aceita por padrão.
- Respostas de menu que disparam ação irreversível (apagar, sobrescrever, reexecutar) exigem confirmação explícita, mesmo quando o menu já tem recomendação.
