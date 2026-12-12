# Validação final - Delivery Baiano (e4)
- Versão: v1.1.0 (commit ad89c06)
- Data e hora: 11/12/2026, 16:25
- Ambiente: npm run api em casa (Node.js / Express / Supabase)
- Quem rodou: Laísa Kelle (<nome Ana Beatriz 1–3>)

| ID | Requisito | Resultado | Evidência | Issue |
|---|---|---|---|---|
| F1 | Rota GET /saude e arquivos do Passo 1 | não concluído | Rota GET /saude e arquivos do Passo 1: você criou src/rotas/saude.js e registrou no src/app.js na branch feat/saude, mas ainda falta concluir/validar os testes e a integração completa com a colega que vai assumir | |
| F2 | Página inicial / cardápio em `public/` | falhou | Pasta `public/` presente no repositório; requisição `GET /` retornou `404 {"erro":"rota não encontrada: GET /"}` na execução testada | |
| F3 | Rota inexistente retorna 404 | não rodou | Middleware central de 404 em `src/app.js` retorna status `404` com `{"erro":"rota não encontrada: ..."}` | |
| F4 | Rota protegida sem token retorna 401 | não rodou | Rotas protegidas exigem token e perfil; conferir `HTTP 401` sem token e `HTTP 403` com perfil sem permissão | |
| RQ06 | Regra de pedido mínimo e regras de pedido | não rodou | Regras em centavos inteiros, bairro, horário e testes com `node:test` (`npm test`) no repositório | |
| LGPD | Consentimento no cadastro e proteção de dados | não rodou | Consentimento de privacidade no cadastro (`public/` e rotas de cadastro) e `backups/` fora do Git/Docker no `.gitignore` e `.dockerignore` | |
| BK01 | Backup e teste de restauração | falhou | `npm run backup` falhou com `getaddrinfo ENOTFOUND HOST_DO_POOLER` por `.env` ainda com host de exemplo; restauração pendente de `.env` válido | |

## Resumo
- O que foi registrado hoje: Rota GET /saude e arquivos do Passo 1: você criou src/rotas/saude.js e registrou no src/app.js na branch feat/saude, mas ainda falta concluir/validar os testes e a integração completa com a colega que vai assumir; também foi registrado o erro `getaddrinfo ENOTFOUND HOST_DO_POOLER` no `npm run backup` e o retorno `404` em `GET /`.
- O que fica para depois: concluir e validar os testes e a integração completa dos Passos 1, 2 e 3 com a colega que vai assumir, configurar o `.env` real (fora do Git) para backup/restauração e executar o teste completo antes da apresentação de segunda (14/12/2026).
