import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as repositorio from "../repositories/usuarioPgRepository.js";
import * as pedidoRepositorio from "../repositories/pedidoArquivoRepository.js";
import { ErroValidacao, ErroNaoAutenticado } from "../erros.js";
import { SEGREDO_JWT, VALIDADE_TOKEN } from "../config/auth.js";

const CUSTO = 10;
const PERFIS = ["cliente", "cozinha", "admin"];
const VERSAO_AVISO = "2026-12-04";

function semSenha({ senhaHash, ...usuario }) {
  return usuario;
}

export async function cadastrar({ nome, email, telefone, senha, aceitouPrivacidade }, perfil = "cliente") {
  if (!PERFIS.includes(perfil)) {
    throw new ErroValidacao("perfil inválido");
  }
  if (!nome || !email) {
    throw new ErroValidacao("informe nome e e-mail");
  }
  if (typeof senha !== "string" || senha.length < 8) {
    throw new ErroValidacao("a senha precisa de pelo menos 8 caracteres");
  }
  if (perfil === "cliente" && aceitouPrivacidade !== true) {
    throw new ErroValidacao("para criar a conta, aceite o aviso de privacidade");
  }
  if (await repositorio.buscarPorEmail(email)) {
    throw new ErroValidacao("e-mail já cadastrado");
  }

  const senhaHash = await bcrypt.hash(senha, CUSTO);
  const consentimento = aceitouPrivacidade
    ? { versao: VERSAO_AVISO, em: new Date().toISOString() }
    : null;

  const usuario = await repositorio.salvar({
    nome,
    email,
    telefone,
    senhaHash,
    perfil,
    consentimento,
  });

  return semSenha(usuario);
}

export async function entrar({ email, senha }) {
  const usuario = await repositorio.buscarPorEmail(email);
  const confere = usuario && !usuario.removidoEm && (await bcrypt.compare(String(senha), usuario.senhaHash));

  if (!confere) {
    throw new ErroNaoAutenticado("e-mail ou senha inválidos");
  }

  const token = jwt.sign({ id: usuario.id, perfil: usuario.perfil }, SEGREDO_JWT, {
    expiresIn: VALIDADE_TOKEN,
  });

  return { token };
}

export async function buscarUsuario(id) {
  const usuario = await repositorio.buscarPorId(id);
  if (!usuario || usuario.removidoEm) {
    throw new ErroNaoAutenticado("usuário não existe mais");
  }
  return semSenha(usuario);
}

// LGPD: o cliente exclui a própria conta. Os dados pessoais somem;
// os pedidos ficam, sem o nome, para as contas do mês
export async function excluirConta(id) {
  await buscarUsuario(id);
  await repositorio.anonimizar(id);
  const pedidosAnonimizados = await pedidoRepositorio.anonimizarCliente(id);
  return {
    mensagem: "conta excluída: seus dados pessoais foram apagados",
    pedidosAnonimizados,
  };
}
