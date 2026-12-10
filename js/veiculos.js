/* ==========================================================
   Página Veículos (veiculos.html)
   - Abrir e fechar o painel de filtros no mobile
   - Filtrar os cartões de veículo por marca, modelo,
     combustível, ano e preço
   - Aplicar a pesquisa rápida que vem da página Início
   A lista de modelos que depende da marca vem de js/modelos.js.
   ========================================================== */

/* ---------- Elementos da página ---------- */

/* Elementos que vamos usar: painel, botão, formulário, cartões e mensagens */
const filtros = document.querySelector(".filtros");                 // painel de filtros
const toggle = document.querySelector(".filtros__toggle");          // botão "Filtros" (mobile)
const form = document.querySelector("#filtros-form");               // formulário com os campos
const cartoes = document.querySelectorAll("#lista-veiculos > li");  // um <li> por veículo
const contagem = document.querySelector("#contagem");               // texto "X veículos encontrados"
const semResultados = document.querySelector("#sem-resultados");    // mensagem de lista vazia

/* ---------- Painel de filtros no mobile ---------- */

/* Marca que o JavaScript está ativo: o CSS passa a esconder os filtros no mobile */
filtros.classList.add("com-js");

/* Botão "Filtros": abre ou fecha o painel e atualiza o aria-expanded (acessibilidade) */
toggle.addEventListener("click", () => {
  const aberto = filtros.classList.toggle("aberto");
  toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
});

/* ---------- Marca e modelo ligados ---------- */

/* A lista "Modelo" passa a mostrar só os modelos da marca escolhida */
const atualizarModelos = ligarMarcaModelo(form.marca, form.modelo);

/* ---------- Filtrar ---------- */

/* Mostra só os cartões que cumprem todos os filtros escolhidos */
function aplicarFiltros() {
  /* Valores escolhidos; vazio quer dizer "Todos" */
  const marca = form.marca.value;
  const modelo = form.modelo.value;
  const combustivel = form.combustivel.value;
  const anoMin = parseInt(form.ano.value, 10) || 0;
  const precoMax = parseInt(form.preco.value, 10) || Infinity;
  let visiveis = 0;

  /* Percorre os cartões e compara com os atributos data-* de cada um */
  cartoes.forEach((li) => {
    const dados = li.querySelector(".card-veiculo").dataset;
    const mostra =
      (!marca || dados.marca === marca) &&
      (!modelo || dados.modelo === modelo) &&
      (!combustivel || dados.combustivel === combustivel) &&
      Number(dados.ano) >= anoMin &&
      Number(dados.preco) <= precoMax;

    /* Esconde ou mostra o cartão e conta os que ficam visíveis */
    li.hidden = !mostra;
    if (mostra) {
      visiveis++;
    }
  });

  /* Atualiza o texto da contagem (singular ou plural) */
  contagem.textContent =
    visiveis === 1 ? "1 veículo encontrado" : `${visiveis} veículos encontrados`;

  /* Mostra a mensagem "Nenhum veículo..." só quando não sobra nenhum */
  semResultados.hidden = visiveis !== 0;
}

/* Botão "Aplicar": filtra sem recarregar a página */
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  aplicarFiltros();

  /* No mobile, fecha o painel depois de aplicar para se verem os resultados */
  filtros.classList.remove("aberto");
  toggle.setAttribute("aria-expanded", "false");
});

/* Botão "Limpar": repõe os campos e volta a mostrar todos os veículos */
form.addEventListener("reset", () => {
  /* O reset só limpa os campos depois deste evento, por isso espera um instante
     e depois volta a pôr todos os modelos na lista e a mostrar todos os carros */
  setTimeout(() => {
    atualizarModelos();
    aplicarFiltros();
  }, 0);
});

/* ---------- Pesquisa rápida vinda da página Início ---------- */

/* Lê a marca e o modelo do endereço (ex.: veiculos.html?marca=BMW&modelo=serie-1) */
const parametros = new URLSearchParams(window.location.search);
const marcaPesquisa = parametros.get("marca") || "";
const modeloPesquisa = parametros.get("modelo") || "";

/* Se a página abriu a partir da pesquisa rápida: escolhe essa marca e esse modelo
   nos filtros e mostra logo só os carros correspondentes */
if (marcaPesquisa || modeloPesquisa) {
  form.marca.value = marcaPesquisa;
  atualizarModelos();
  form.modelo.value = modeloPesquisa;
  aplicarFiltros();
}
