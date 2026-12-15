import * as servico from "../services/authService.js";

export async function cadastrar(req, res) {
  const usuario = await servico.cadastrar(req.body ?? {});
  res.status(201).json(usuario);
}

export async function entrar(req, res) {
  const resposta = await servico.entrar(req.body ?? {});
  res.json(resposta);
}

export async function eu(req, res) {
  const usuario = await servico.buscarUsuario(req.usuario.id);
  res.json(usuario);
}

// DELETE /auth/conta - o cliente logado exclui a própria conta
export async function excluirConta(req, res) {
  const resposta = await servico.excluirConta(req.usuario.id);
  res.json(resposta);
}
