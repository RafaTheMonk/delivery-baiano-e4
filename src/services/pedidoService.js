import Produto from "../models/produto.js";
import Pedido from "../models/pedido.js";
import { buscarProduto } from "../dados/cardapio.js";
import { ErroValidacao, ErroNaoEncontrado, ErroSemPermissao } from "../erros.js";
import * as repositorio from "../repositories/pedidoPgRepository.js";

const STATUS = ["recebido", "em preparo", "saiu para entrega", "entregue", "cancelado"];

function produtoDoCardapio(id) {
  const dados = buscarProduto(Number(id));
  if (!dados) {
    throw new ErroValidacao(`prato ${id} não existe`);
  }
  return new Produto(dados.id, dados.nome, dados.preco, dados.estoque, dados.ativo);
}

export async function criarPedido({ cliente, bairro, hora, itens }, usuario) {
  if (!cliente) {
    throw new ErroValidacao("informe o nome do cliente");
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    throw new ErroValidacao("o pedido precisa de pelo menos um item");
  }
  const pedido = new Pedido(bairro, hora);
  try {
    for (const item of itens) {
      pedido.adicionarItem(produtoDoCardapio(item.id), item.qtd);
    }
    pedido.validar();
    return repositorio.salvar({ cliente, usuarioId: usuario.id, ...pedido.paraObjeto() });
  } catch (erro) {
    if (erro instanceof ErroValidacao) throw erro;
    throw new ErroValidacao(erro.message);
  }
  return repositorio.salvar({ cliente, usuarioId: usuario.id, ...pedido.paraObjeto() });
}
export async function buscarPedido(id, usuario) {
  const pedido = await repositorio.buscarPorId(id);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} não existe`);
  }
  if (usuario.perfil === "cliente" && pedido.usuarioId !== usuario.id) {
    throw new ErroSemPermissao("esse pedido não é seu");
  }
  return pedido;
}

export async function listarDoCliente(usuarioId) {
  const pedidos = await repositorio.listar();
  return pedidos.filter((pedido) => pedido.usuarioId === usuarioId).reverse();
}

export async function listarFila() {
  const pedidos = await repositorio.listar();
  return pedidos.filter((pedido) => pedido.status !== "entregue" && pedido.status !== "cancelado");
}

export async function mudarStatus(id, status) {
  if (!STATUS.includes(status)) {
    throw new ErroValidacao(`status invÃ¡lido. Use um destes: ${STATUS.join(", ")}`);
  }
  const pedido = await repositorio.atualizarStatus(id, status);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} nÃ£o existe`);
  }
  return pedido;
}
