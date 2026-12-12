## v1.1.0 - 12/12/2026

### Adicionado
- GET /saude: a versão no ar e se o banco responde (teste de fumaça)
- npm run backup e npm run restaurar: cópia do banco e teste de restauração

### Alterado
- backups/ fora do Git e da imagem do Docker (LGPD)

# Changelog

## v1.0.0
10/12/2026
- Publicação com Docker: container da API Node/Express e container Nginx como proxy reverso com HTTPS (`8443`) e redirecionamento HTTP (`8080`)
- Integração com banco de dados relacional no Supabase e configuração de variáveis via `.env`
- Documentação da publicação com Docker na seção do `README.md` e tag `v1.0.0`

## Sprint 4 - Pedidos, regras de negócio e relatórios
- Fluxo de criação e consulta de pedidos pela API e interface web com persistência no banco
- Regras de negócio de pedidos, tratamento de erros e geração de relatórios em CSV
- Testes automatizados e ajustes de validação da aplicação

## Sprint 3 - Pedido seguro
- Autenticação de usuários com JWT e criptografia de senhas com `bcryptjs`
- Controle de perfis de acesso e adequações de proteção de dados conforme a LGPD

## Sprint 1 e 2 - Base do projeto e catálogo
- Estrutura inicial do projeto Full-Stack com Node.js, Express e front-end em HTML, CSS e JavaScript
- Rotas iniciais, exibição do cardápio/produtos e preparação da conexão com o banco de dados