# QA E2E — GastroCore Lab

[![QA E2E - GastroCore Lab](https://github.com/paulohluzz/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg?branch=main)](https://github.com/paulohluzz/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

Testes E2E automatizados com Playwright para o ambiente público do [GastroCore Lab](https://lab.gastrocore.cesic.com.br).

## Cenários cobertos

- Acessa o painel executivo usando o perfil de demonstração Helena Tavares.
- Filtra o painel por uma unidade operacional.
- Abre Fichas Técnicas e pesquisa uma receita.

## Executar localmente

```bash
npm ci
npx playwright install
npx playwright test --project=chromium
```

## Estratégia da esteira

Os testes rodam em pushes para `main` e em pull requests direcionados a `main`.
Também podem ser iniciados manualmente pela aba Actions, com escolha do navegador.
A esteira tem limite de tempo e cancela execuções antigas no mesmo branch.
O relatório HTML é publicado como artifact por sete dias, mesmo quando os testes falham.
