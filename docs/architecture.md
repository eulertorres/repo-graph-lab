# Arquitetura-Alvo

## Fase 1

Sistema simples em uma stack unica de JavaScript:

- frontend em `HTML + CSS + JavaScript`
- backend em `Node.js`
- scanner local usando `fs`
- banco `PostgreSQL`

## Fase 2

Separacao mais clara das camadas:

- `frontend/` para UI
- `backend/src/api` para rotas
- `backend/src/services` para logica
- `backend/src/scanner` para analise do repositorio
- `sql/` para schema e queries

## Entidades principais

- `project`
- `directory`
- `file`
- `symbol`
- `table`
- `relation`

## Relacoes principais

- diretorio contem diretorio
- diretorio contem arquivo
- arquivo declara simbolo
- arquivo importa arquivo
- simbolo chama simbolo
- arquivo consulta tabela
- arquivo referencia dado externo

## Observacao didatica

Nao vamos tentar copiar o `visualizador_xarc` inteiro logo no inicio. Vamos reconstruir a ideia por camadas para voce entender cada parte.

