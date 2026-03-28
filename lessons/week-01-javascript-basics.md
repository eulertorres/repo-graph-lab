# Aula 1 - JavaScript Basico

## Objetivo

Entender o alicerce da linguagem antes de entrar em frontend, backend e banco.

## O que estudar nesta aula

- `const` e `let`
- tipos primitivos
- arrays
- objetos
- funcoes
- `if`
- `for`

## Modelo mental

Pense assim:

- variavel guarda um valor
- array guarda uma lista
- objeto guarda um conjunto de propriedades
- funcao recebe entrada, processa e devolve saida

## Exemplos

```js
const projectName = "repo-graph-lab";
let fileCount = 3;

const languages = ["javascript", "sql", "html"];

const project = {
  name: projectName,
  active: true,
  fileCount,
};

function formatProjectSummary(name, count) {
  return `${name} tem ${count} arquivos analisados`;
}
```

## O que voce precisa conseguir explicar

- diferenca entre `const` e `let`
- diferenca entre array e objeto
- o que uma funcao recebe e o que ela retorna
- o que um `for` faz

## Mini desafio

Crie uma lista de arquivos de um projeto e escreva uma funcao que:

1. receba essa lista
2. conte quantos arquivos existem
3. retorne uma frase com o resultado

## Proximo passo

Depois desta aula vamos ligar JavaScript a uma pagina HTML e mostrar dados na tela.

