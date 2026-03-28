# Repo Graph Lab

Repositorio de estudo para aprender JavaScript, SQL, frontend e backend do zero enquanto construimos um analisador de repositorios.

## Objetivo final

Construir um programa que:

- le um repositorio local
- identifica diretorios, arquivos, linguagens e funcoes
- extrai relacoes relevantes entre partes do codigo
- registra os dados em banco SQL
- monta um grafo navegavel no navegador

O alvo final e inspirado no `visualizador_xarc`, mas sera reconstruido passo a passo para aprendizado.

## Assumicao deste repositorio

Aqui eu assumi que "Java" significa `JavaScript`, porque o plano anterior era aprender `JavaScript + Python + SQL`.

## Stack de aprendizado

- Frontend inicial: `HTML`, `CSS` e `JavaScript` puro
- Backend inicial: `Node.js` com modulos nativos
- Banco: `PostgreSQL`
- Evolucao futura: parser mais rico, API melhor estruturada e visualizacao de grafo

## Estrutura

```text
repo-graph-lab/
  backend/
    src/
  frontend/
  sql/
  docs/
  samples/
```

## Como rodar

1. Iniciar o servidor

```bash
npm run dev
```

2. Abrir no navegador

```text
http://localhost:3000
```

3. Rodar o scanner inicial

```bash
npm run scan
```

## Roadmap

- Planejamento detalhado: `docs/roadmap-12-weeks.md`
- Milestones: `docs/milestones.md`
- Arquitetura-alvo: `docs/architecture.md`

## Primeira meta

Entender bem estes fundamentos:

- variaveis, funcoes, arrays e objetos em JavaScript
- HTML e CSS basicos
- como um servidor HTTP responde uma rota
- como o frontend conversa com o backend
- como modelar dados iniciais em SQL

