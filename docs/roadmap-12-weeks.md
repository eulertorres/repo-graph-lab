# Roadmap de 12 Semanas

## Visao geral

O objetivo nao e apenas "fazer funcionar". O objetivo e entender como um sistema full stack nasce, cresce e vira uma ferramenta de analise de repositorios.

Cada semana tem:

- foco principal
- conceitos
- entregavel
- criterio de conclusao

## Semana 1 - Fundamentos de JavaScript

Foco:
- sintaxe basica
- variaveis
- tipos
- condicionais
- loops
- funcoes

Conceitos:
- `let`, `const`
- `string`, `number`, `boolean`, `null`, `undefined`
- `if`, `for`, `while`
- funcoes nomeadas e arrow functions

Entregavel:
- pequenos exercicios em JavaScript explicados em voz alta ou por escrito

Criterio de conclusao:
- conseguir ler e escrever funcoes pequenas sem copiar

## Semana 2 - HTML, CSS e DOM

Foco:
- estrutura da pagina
- selecao de elementos
- eventos
- renderizacao de listas

Conceitos:
- tags HTML
- classes e ids
- `querySelector`
- `addEventListener`
- manipulacao do DOM

Entregavel:
- pagina simples listando arquivos simulados de um repositorio

Criterio de conclusao:
- conseguir atualizar a interface a partir de um array JavaScript

## Semana 3 - Node.js e HTTP

Foco:
- entender backend
- criar servidor
- criar rotas
- retornar JSON

Conceitos:
- `node`
- modulo `http`
- headers
- request e response
- JSON

Entregavel:
- backend com rota `/api/health` e rota `/api/files`

Criterio de conclusao:
- conseguir explicar o fluxo navegador -> servidor -> resposta

## Semana 4 - Arquivos e sistema operacional

Foco:
- ler diretorios e arquivos do disco
- montar uma arvore simples de repositorio

Conceitos:
- `fs/promises`
- `path`
- recursao
- filtros de extensao

Entregavel:
- scanner inicial que retorna diretorios e arquivos do repositorio

Criterio de conclusao:
- conseguir percorrer um projeto local sem modificar nada

## Semana 5 - SQL e modelagem relacional

Foco:
- aprender banco relacional de verdade
- modelar dados do scanner

Conceitos:
- `CREATE TABLE`
- `INSERT`
- `SELECT`
- `UPDATE`
- `DELETE`
- chave primaria
- chave estrangeira

Entregavel:
- schema inicial para projetos, arquivos e simbolos

Criterio de conclusao:
- conseguir explicar por que cada tabela existe

## Semana 6 - Integracao Node + PostgreSQL

Foco:
- salvar dados escaneados no banco
- ler e expor esses dados pela API

Conceitos:
- conexao com banco
- queries parametrizadas
- persistencia
- tratamento de erro

Entregavel:
- endpoint que salva um scan e endpoint que lista resultados

Criterio de conclusao:
- rodar scan, persistir e consultar pelo navegador ou Postman

## Semana 7 - Parser de codigo: funcoes, classes e imports

Foco:
- extrair mais informacao do codigo

Conceitos:
- heuristicas
- regex com cuidado
- parse por extensao
- diferenca entre precisao e simplicidade

Entregavel:
- extrair pelo menos:
  - linguagem do arquivo
  - funcoes JavaScript
  - classes JavaScript
  - imports locais

Criterio de conclusao:
- enxergar no grafo mais do que so pastas e arquivos

## Semana 8 - Frontend consumindo API

Foco:
- buscar dados do backend
- renderizar uma arvore navegavel

Conceitos:
- `fetch`
- estado de interface
- loading
- erro
- filtros

Entregavel:
- UI com arvore de diretorios e painel de detalhes

Criterio de conclusao:
- navegar por repositorio e ver detalhes basicos de cada no

## Semana 9 - Estrutura de grafo

Foco:
- transformar entidades em nos e arestas

Conceitos:
- node
- edge
- tipos de relacao
- ids estaveis

Entregavel:
- JSON de grafo com nos e arestas

Criterio de conclusao:
- conseguir gerar um `graph.json` consistente

## Semana 10 - Visualizacao do grafo

Foco:
- desenhar o grafo no frontend

Conceitos:
- canvas ou SVG
- pan
- zoom
- destaque de relacoes

Entregavel:
- visualizador MVP do grafo

Criterio de conclusao:
- clicar num no e enxergar suas relacoes

## Semana 11 - SQL mais rico e dados externos

Foco:
- detectar tabelas SQL e referencias de dados

Conceitos:
- parser simples de `CREATE TABLE`
- leitura heuristica de queries
- referencias a CSV e JSON

Entregavel:
- registrar tabelas, colunas e relacoes basicas com arquivos

Criterio de conclusao:
- ver conexoes entre codigo e dados

## Semana 12 - Consolidacao e versao v1 de estudo

Foco:
- refinar arquitetura
- limpar codigo
- documentar
- fechar a primeira versao

Conceitos:
- modularizacao
- revisao tecnica
- backlog
- proximos passos

Entregavel:
- repositorio organizado com demo funcional

Criterio de conclusao:
- executar scan de um repositorio real e visualizar o resultado

## Resultado esperado ao final

Voce vai saber:

- como funciona frontend e backend
- como JavaScript roda no navegador e no servidor
- como modelar dados em SQL
- como um scanner de repositorio e construido
- como uma visualizacao em grafo nasce a partir de dados estruturados

