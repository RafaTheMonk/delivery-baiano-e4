import express from "express";
import path from "node:path";
import rotasSaude from "./rotas/saude.js";
import rotasProdutos from "./rotas/produtos.js";
import rotasPedidos from "./rotas/pedidos.js";
import rotasAuth from "./rotas/auth.js";
import rotasRelatorios from "./rotas/relatorios.js";
import { ErroValidacao, ErroNaoEncontrado } from "./erros.js";
import { auditar } from "./middlewares/auditar.js";

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use(auditar);

app.use(express.json());
// o app.js está em src/, e a pasta public/ fica na raiz do projeto
app.use(express.static(path.join(import.meta.dirname, "..", "public")));
app.use(rotasSaude);
app.use(rotasProdutos);
app.use(rotasPedidos);
app.use(rotasAuth);
app.use(rotasRelatorios);
app.post("/pedidos", (req, res) => {
  const novoPedido = {
    id: Date.now(),
    ...req.body,
    status: "criado"
  };

  return res.status(201).json(novoPedido);
});

app.use((req, res) => {
  res.status(404).json({ erro: `rota não encontrada: ${req.method} ${req.url}` });
});

app.use((erro, req, res, next) => {
  if (erro instanceof ErroValidacao) {
    return res.status(400).json({ erro: erro.message });
  }
  if (erro instanceof ErroNaoEncontrado) {
    return res.status(404).json({ erro: erro.message });
  }
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "o corpo não é um JSON válido" });
  }
  console.error(erro);
  return res.status(500).json({ erro: "erro interno, tente de novo em instantes" });
});

export default app;
