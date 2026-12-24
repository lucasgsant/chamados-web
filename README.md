# Chamados: telas em Vue

Precisa do Node 22.18 ou mais novo na linha 22, ou do 24.12 em diante.

```
npm install
npm run dev
```

Abra o endereço que aparecer no terminal. Os dados ficam só na memória: recarregar a página volta ao início.

## Fluxo

```
Em revisão --aprova + documento--> Aguardando assinatura --gestor assina--> Finalizado
     \--recusa + motivo--> Recusado
```

## Ordem de leitura

1. `src/types/chamado.ts`: formato dos dados
2. `src/views/MeusChamadosView.vue`: lista
3. `src/views/NovoChamadoView.vue`: formulário
4. `src/views/DetalheChamadoView.vue`: tela com parâmetro na URL
5. `src/router/index.ts`: qual URL abre qual tela
6. `src/services/chamadosService.ts`: backend de mentira

## Exercício 1: fila do revisor (`RevisaoView.vue`)

1. Liste só os chamados em revisão, com `listarChamados('EmRevisao')`. Parta da tela de lista.
2. Em cada chamado, coloque o botão **Recusar**, que pede um motivo e chama `recusarChamado(id, motivo)`.
3. Coloque o botão **Aprovar**, que exige um arquivo e chama `aprovarChamado(id, arquivo.name)`.
   Dica: `v-model` não funciona em `<input type="file">`. Use `@change` e leia
   `(evento.target as HTMLInputElement).files?.[0]`.
4. Depois de cada ação, busque a lista de novo. É o Refresh Data.
5. Mostre a mensagem quando o serviço devolver erro.

Pronto quando: o chamado sai da fila e o detalhe mostra o novo status.

## Exercício 2: assinatura do gestor (`AssinaturaView.vue`)

1. Liste os chamados com status `AguardandoAssinatura`, mostrando o nome do documento.
2. Peça o nome do gestor e chame `assinarChamado(id, nome)`.

Pronto quando: um chamado criado por você chega a Finalizado passando pelas três telas.

## Exercício 3: componente

As duas filas ficaram parecidas. Extraia a parte repetida para `src/components/`.
