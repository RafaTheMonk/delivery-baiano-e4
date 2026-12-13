const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

async function mostrarCardapio() {
  const lista = document.querySelector("#cardapio-api");
  if (!lista) return;

  try {
    const resposta = await fetch("/produtos");
    if (!resposta.ok) return;
    const pratos = await resposta.json();
    if (!Array.isArray(pratos) || pratos.length === 0) return;

    lista.replaceChildren();
    for (const prato of pratos) {
      const item = document.createElement("li");

      const nome = document.createElement("h3");
      nome.textContent = prato.nome;

      const preco = document.createElement("p");
      const valor = document.createElement("strong");
      valor.textContent = reais.format((Number(prato.preco) || 0) / 100);
      preco.append(valor);

      item.append(nome, preco);
      lista.append(item);
    }
  } catch (_) {
    // Mantem o conteudo atual se a API nao estiver acessivel
  }
}

mostrarCardapio();
