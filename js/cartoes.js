// ==========================================================
// GaragemFácil · Cartões de veículo
// Cria o HTML de um cartão a partir dos dados de um carro
// (lista VEICULOS, lida da base de dados pelo js/bd.js). É usado na página
// Início (destaques) e na página Veículos (listagem).
// A função formatarNumero() vem de js/bd.js.
// ==========================================================

/* Cria e devolve um <li> com o cartão completo do carro recebido */
function criarCartao(veiculo) {
  /* Nome mostrado no cartão: marca, modelo e versão */
  const nome = `${veiculo.marca} ${veiculo.modelo} ${veiculo.versao}`;

  /* Cada cartão fica dentro de um <li>, porque a grelha é uma lista (<ul>) */
  const li = document.createElement("li");

  /* <article> com a classe extra "card-veiculo--reservado" quando o carro está reservado */
  const cartao = document.createElement("article");
  cartao.className = "card-veiculo";
  if (veiculo.reservado) {
    cartao.classList.add("card-veiculo--reservado");
  }

  /* Conteúdo do cartão. A foto é WebP 600×450 (4:3): width e height evitam que a
     página "salte" enquanto carrega, e loading="lazy" só a descarrega quando está
     perto do ecrã. O caminho da foto vem da tabela "fotos" (vista "cartao"). A etiqueta "Reservado" só entra se o carro estiver reservado */
  cartao.innerHTML = `
    <div class="card-veiculo__foto">
      ${veiculo.reservado ? '<p class="etiqueta-reservado">Reservado</p>' : ""}
      <button type="button" class="btn-favorito" data-id="${veiculo.id}"
        aria-pressed="${eFavorito(veiculo.id)}" aria-label="Guardar ${nome} nos favoritos">♥</button>
      <img src="${fotoDoVeiculo(veiculo, "cartao")}" alt="${nome}" width="600" height="450" loading="lazy" decoding="async">
    </div>
    <div class="card-veiculo__corpo">
      <h3>${nome}</h3>
      <p class="card-veiculo__info">${veiculo.ano} · ${veiculo.combustivel} · ${formatarNumero(veiculo.km)} km · ${veiculo.caixa.split(",")[0]}</p>
      <p class="card-veiculo__preco">${formatarNumero(veiculo.preco)} €</p>
      <a href="veiculo.html?id=${veiculo.id}" class="btn btn-primario">Ver detalhes</a>
    </div>`;

  /* Botão do coração: ao clicar, põe ou tira o carro dos favoritos
     e atualiza o aria-pressed (o CSS pinta o coração quando é "true") */
  const botaoFavorito = cartao.querySelector(".btn-favorito");
  botaoFavorito.addEventListener("click", () => {
    const ficou = alternarFavorito(veiculo.id);
    botaoFavorito.setAttribute("aria-pressed", ficou);
  });

  /* Junta o cartão ao <li> e devolve-o para a página o pôr na grelha */
  li.append(cartao);
  return li;
}
