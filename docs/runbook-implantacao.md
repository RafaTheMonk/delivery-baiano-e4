Versão: v1.1.0 - revisado em 12/12/2026

## 1. O que precisa ter

- Git e Git Bash (ou terminal compatível)
- Node.js instalado e dependências do projeto (`npm ci` ou `npm install`)
- Docker Desktop em execução (para ambiente com Docker e HTTPS)
- Acesso ao repositório no GitHub e permissão no projeto do Supabase
- Arquivo `.env` criado localmente a partir do `.env.example` (nunca versionado no Git nem enviado em grupo/Classroom; o `DATABASE_URL` é obtido no painel do Supabase e o `.env` é pedido em particular a quem cuida do banco)

## 2. Primeira implantação, do zero

| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone https://github.com/Williane-cloud/delivery-baiano-e4.git` | Pasta `delivery-baiano-e4` criada localmente |
| 2 | `cd delivery-baiano-e4 && git checkout v1.1.0` | Repositório posicionado na tag `v1.1.0` |
| 3 | Criar `.env` a partir de `.env.example` e preencher variáveis (incluindo `DATABASE_URL`) | Arquivo `.env` presente localmente e ignorado pelo Git |
| 4 | Gerar o certificado local esperado pela configuração HTTPS/Nginx | Arquivos de certificado gerados na pasta configurada |
| 5 | `docker compose up -d --build` | Imagens construídas e contêineres iniciados sem erro |
| 6 | Abrir `https://localhost:8443` | Página/resposta da aplicação acessível via HTTPS local |

> Ao encerrar um teste em máquina compartilhada (como na apresentação de 14/12), rodar `docker compose down` e apagar o `.env` local.

## 3. Teste de fumaça (2 minutos, depois de toda implantação)

| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` (ou `/saude` na API) | Status `200` com `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | Resposta da aplicação/cardápio sem erro de servidor |
| F3 | `http://localhost:8080/` | Redirecionamento ou resposta esperada do proxy/HTTP |
| F4 | Rota protegida sem token | Status `401` (não autorizado) |
| F5 | Login com o usuário de teste | Token/resposta de autenticação válida |
| F6 | Um pedido completo no modo celular do navegador | Pedido criado e exibido sem erro na interface/API |

## 4. Atualizar para uma versão nova

1. Avisar a equipe/responsável sobre a janela de manutenção.
2. Rodar `npm run backup` antes de alterar o ambiente ou o banco.
3. Buscar tags e trocar para a versão desejada: `git fetch --tags` e `git checkout v1.1.0` (ou a nova tag).
4. Subir/atualizar os serviços com `docker compose up -d --build`.
5. Executar o teste de fumaça (`F1` a `F6`) e registrar a operação na seção 8.

## 5. Voltar para a versão anterior (rollback)

1. Quando a nova versão apresentar falha crítica no teste de fumaça ou na operação, interromper/substituir a implantação atual.
2. Voltar o código para a tag estável anterior (`git fetch --tags` e `git checkout v1.0.0` ou a tag anterior válida) e reconstruir com `docker compose up -d --build`.
3. Se a versão nova tiver alterado estrutura ou dados do banco, avaliar o impacto antes de restaurar e validar com `npm run restaurar -- <arquivo-de-backup>` (que roda em transação com `ROLLBACK` no schema `restauro`).

## 6. Backup e restauração

- **Quando fazer:** antes de atualizações de versão, migrações/testes no banco e periodicamente conforme rotina da equipe.
- **Gerar backup:** `npm run backup` (salva arquivo `.json` em `backups/`).
- **Regra LGPD:** backups contêm dados pessoais/sensíveis; a pasta `backups/` fica fora do Git (`.gitignore`) e da imagem Docker (`.dockerignore`) e nunca deve ser enviada ao GitHub, WhatsApp ou Classroom.
- **Testar restauração (sem alterar dados reais):** `npm run restaurar -- backups/<arquivo>.json` (valida as linhas em transação e executa `ROLLBACK` ao final).

## 7. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Erro ao conectar no Docker ou `docker compose` falha ao iniciar | Docker Desktop fechado ou serviço parado | Abrir o Docker Desktop, aguardar iniciar por completo e rodar `docker compose up -d --build` novamente |
| Porta já em uso ao subir servidor ou contêiner | Outro processo/contêiner ocupando a mesma porta | Encerrar o processo anterior ou parar contêineres antigos (`docker compose down`) antes de subir de novo |
| Erro de conexão com o banco ou `GET /saude` com `"banco":"fora do ar"` e HTTP `503` | `DATABASE_URL` ausente/incorreto no `.env` ou banco indisponível | Conferir `DATABASE_URL` no `.env` (sem expor segredos) e testar conectividade com o banco |
| Aviso de certificado não confiável no navegador em `https://localhost:8443` | Certificado autoassinado/local usado em desenvolvimento | Conferir se o certificado foi gerado corretamente e prosseguir apenas no ambiente local de teste |

## 8. Histórico de implantações

| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | Equipe delivery-baiano-e4 | Base inicial registrada |
| 12/12/2026 | v1.1.0 | Equipe delivery-baiano-e4 | Rota `/saude`, backup/restauração, tag `v1.1.0` e validação inicial conferidos |
