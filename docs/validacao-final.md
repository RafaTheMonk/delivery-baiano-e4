# Validação final - Delivery Baiano (e4)

- Versão: v1.1.0 (commit 76d0391)
- Data e hora: 12/12/2026
- Ambiente: npm run api / Node.js local com Supabase
- Quem rodou: Ana Beatriz

| ID | Requisito | Resultado | Evidência | Issue |
|---|---|---|---|---|
| F1 | GET /saude retorna versão e status do banco | passou | `node --test` em `tests/tests/api.test.js` passou (`ℹ pass 2`, `ℹ fail 0`); rota lê `package.json` (`1.1.0`) e executa `SELECT 1` no pool | |
| F2 | Página inicial / cardápio em `public/` | pendente de conferir no servidor/API | Conferir resposta de `GET /` e exibição dos itens em `public/` após subir a API | |
| F3 | Rota inexistente retorna 404 JSON | pendente de conferir em requisição | Middleware final em `src/app.js` retorna `404` com `{"erro":"rota não encontrada: ..."}`; conferir em requisição HTTP | |
| F4 | Rotas protegidas exigem autenticação/perfil | pendente de conferir em requisição | Conferir `401` sem token e `403` sem permissão nas rotas protegidas | |
| F5 | Backup e restauração com conferência de linhas | passou | `npm run restaurar` retornou `usuarios: 0 no arquivo, 0 restauradas - OK` e `pedidos: 0 no arquivo, 0 restauradas - OK`; `backups/` ignorada no `.gitignore` e `.dockerignore` | |
| RQ06 | Pedido mínimo e regras de cálculo | passou | `tests/tests/regras.test.js` passou em `npm test` (`ℹ fail 0`) | |

## Resumo

- Itens conferidos e aprovados nesta rodada: **2** (F1 e RQ06 via `npm test`, além da conferência do teste de restauração F5 no banco atual).
- Itens pendentes de execução HTTP/tela: **3** (F2, F3 e F4 — rodar requisições reais contra a API/servidor e anotar status/corpo; abrir *issue* com label `bug` caso algum falhe).
- O que fica para a apresentação de 14/12: executar implantação limpa a partir da tag `v1.1.0`, rodar o teste de fumaça completo e atualizar o histórico do runbook.
