---
name: fim-de-fase
description: Fecha uma fase ou exercício do projeto chamados-web - limpa código não usado, corrige a indentação e revisa boas práticas de Vue e TypeScript. Use quando o usuário disser que terminou uma fase ou um exercício inteiro ("terminei a fase 3", "exercício pronto") ou digitar /fim-de-fase. Não use ao fim de um passo intermediário ("terminei o passo 4").
---

# Fim de fase

O projeto é de aprendizado: o usuário está estudando Vue e vem do OutSystems.
Limpeza e indentação você aplica. Melhorias de boas práticas você explica, e o
usuário implementa.

## 1. Verificar o ponto de partida

1. Descubra a fase pelo pedido ou pela conversa e leia no `README.md` o que ela
   pede e o "Pronto quando", se houver.
2. Liste os arquivos de `src/` que a fase alterou. Se não der para saber, use todos.
3. Rode `npm run build`. Se falhar, pare: explique o erro e como corrigir, sem
   seguir para a limpeza.

O projeto pode não ter git, então não há como desfazer. Leia cada arquivo antes
de editar e faça edições pequenas, sem reescrever o arquivo inteiro.

## 2. Limpar (aplicar)

Ache o que não é usado:

```
npx --no-install vue-tsc --noEmit -p tsconfig.app.json --noUnusedLocals --noUnusedParameters
```

- Remova imports e variáveis não usados e `console.log` de depuração.
- Remova código comentado. Mantenha os comentários que explicam algo, inclusive
  as comparações com o OutSystems.
- Se um componente ou função inteira parecer sem uso, pergunte antes de apagar.

## 3. Indentar (aplicar)

Siga o estilo que o projeto já tem:

- 2 espaços, aspas simples no script, sem ponto e vírgula.
- Sem linhas em branco sobrando depois de `<script>` e `<template>`, antes de
  fechá-los ou em sequência.
- Tag com muitas props: uma por linha, com o `>` ou `/>` alinhado à abertura.
- Componentes em PascalCase, no import e no template: `<TabelaChamados />`.

Não instale Prettier, ESLint ou outra dependência sem o usuário pedir.

## 4. Revisar boas práticas (só relatar)

- **Componentes:** props tipadas; o componente não altera as props; quem só exibe
  não chama serviço.
- **Template:** `v-for` com `:key` estável; `v-if` e `v-for` em elementos separados;
  `v-if` igual no `<th>` e no `<td>` da mesma coluna.
- **Estado:** `computed` para valor derivado, em vez de um `ref` sincronizado à mão.
- **Chamadas assíncronas:** tratam carregando, erro e vazio; o botão fica
  desabilitado durante o envio.
- **Tipos:** sem `any` e sem `as` desnecessário.
- **Acessibilidade:** campos com `label`; `type="button"` nos botões que não enviam
  formulário; erros com `role="alert"`.
- **Repetição:** trecho igual em duas ou mais telas que valha extrair.

Relate só problemas reais, com `arquivo:linha`, o motivo e uma dica. Não entregue
a solução pronta nem adiante exercícios futuros, a menos que o usuário peça.
Se não houver nada, diga isso.

## 5. Conferir e resumir

Rode de novo o comando do item 2 e o `npm run build`. Se algo quebrou por causa da
limpeza, corrija.

Responda em português, curto:

1. **Fase:** se cumpre o que o README pede, e o que falta testar no navegador.
2. **O que mudei:** por arquivo.
3. **Para você melhorar:** os achados do item 4, do mais importante ao menos.
