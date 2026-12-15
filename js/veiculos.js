/* ==========================================================
   Página Veículos (veiculos.html)
   - Abrir e fechar o painel de filtros no mobile
   - Criar os cartões a partir da lista VEICULOS (lida da base de dados pelo js/bd.js)
   - Filtrar por marca, modelo, combustível, ano, preço e disponibilidade
   - Ordenar por preço, ano ou quilómetros
   - Dividir os resultados em páginas de 6 carros
   - Aplicar a pesquisa rápida que vem da página Início
   A lista de modelos que depende da marca vem de js/modelos.js e
   a função criarCartao() vem de js/cartoes.js.
   ========================================================== */

/* ---------- Elementos da página ---------- */

/* Elementos que vamos usar: painel, botão, formulário, lista, mensagens, ordenação e paginação */
const filtros = document.querySelector(".filtros");                 // painel de filtros
const toggle = document.querySelector(".filtros__toggle");          // botão "Filtros" (mobile)
const form = document.querySelector("#filtros-form");               // formulário com os campos
const lista = document.querySelector("#lista-veiculos");            // <ul> onde entram os cartões
const contagem = document.querySelector("#contagem");               // texto "X veículos encontrados"
const semResultados = document.querySelector("#sem-resultados");    // mensagem de lista vazia
const ordenar = document.querySelector("#ordenar");                 // lista "Ordenar por"
const paginacao = document.querySelector("#paginacao");             // zona dos botões das páginas

/* Quantos carros aparecem em cada página */
const POR_PAGINA = 6;

/* Página que está a ser mostrada (começa na 1) */
let paginaAtual = 1;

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

/* Converte o nome do modelo no valor usado no filtro (ex.: "Mégane" → "megane", "Série 1" → "serie-1"):
   tira os acentos, passa a minúsculas e troca os espaços por hífenes */
function valorDoModelo(modelo) {
  return modelo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
}

/* ---------- Filtrar e ordenar ---------- */

/* Devolve só os carros que cumprem todos os filtros escolhidos no formulário */
function carrosFiltrados() {
  /* Valores escolhidos; vazio quer dizer "Todos" */
  const marca = form.marca.value;
  const modelo = form.modelo.value;
  const combustivel = form.combustivel.value;
  const anoMin = parseInt(form.ano.value, 10) || 0;
  const precoMax = parseInt(form.preco.value, 10) || Infinity;
  const soDisponiveis = form.estado.value === "disponivel";
  const soFavoritos = form.estado.value === "favoritos";

  /* Um carro passa se cumprir cada filtro (ou se esse filtro estiver em "Todos") */
  return VEICULOS.filter((carro) =>
    (!marca || carro.marca === marca) &&
    (!modelo || valorDoModelo(carro.modelo) === modelo) &&
    (!combustivel || carro.combustivel === combustivel) &&
    carro.ano >= anoMin &&
    carro.preco <= precoMax &&
    !(soDisponiveis && carro.reservado) &&
    (!soFavoritos || eFavorito(carro.id))
  );
}

/* Ordena uma cópia da lista conforme a opção de "Ordenar por".
   O sort() recebe uma função que compara dois carros: um resultado negativo põe "a" primeiro */
function ordenarCarros(carros) {
  const copia = [...carros];
  switch (ordenar.value) {
    case "preco-asc":
      copia.sort((a, b) => a.preco - b.preco);
      break;
    case "preco-desc":
      copia.sort((a, b) => b.preco - a.preco);
      break;
    case "ano-desc":
      copia.sort((a, b) => b.ano - a.ano);
      break;
    case "km-asc":
      copia.sort((a, b) => a.km - b.km);
      break;
  }
  return copia;
}

/* ---------- Mostrar resultados ---------- */

/* Filtra, ordena, corta a página atual e mostra os cartões, a contagem e a paginação */
function mostrarResultados() {
  const carros = ordenarCarros(carrosFiltrados());

  /* Número de páginas (pelo menos 1) e página atual dentro dos limites */
  const totalPaginas = Math.max(1, Math.ceil(carros.length / POR_PAGINA));
  paginaAtual = Math.min(paginaAtual, totalPaginas);

  /* Só os carros da página atual (ex.: página 2 → do 7.º ao 12.º) */
  const inicio = (paginaAtual - 1) * POR_PAGINA;
  const daPagina = carros.slice(inicio, inicio + POR_PAGINA);

  /* Apaga os cartões antigos e cria os novos */
  lista.replaceChildren(...daPagina.map(criarCartao));

  /* Atualiza o texto da contagem (singular ou plural) */
  contagem.textContent =
    carros.length === 1 ? "1 veículo encontrado" : `${carros.length} veículos encontrados`;

  /* Mostra a mensagem "Nenhum veículo..." só quando não sobra nenhum */
  semResultados.hidden = carros.length !== 0;

  /* Volta a desenhar os botões das páginas */
  criarPaginacao(totalPaginas);
}

/* Cria os botões "Anterior", 1, 2, ... e "Seguinte" (só se houver mais de uma página) */
function criarPaginacao(totalPaginas) {
  paginacao.replaceChildren();
  if (totalPaginas <= 1) {
    return;
  }

  /* Cria um botão; "destino" é a página para onde o botão leva */
  function botao(texto, destino, rotulo) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "paginacao__botao";
    b.textContent = texto;
    b.setAttribute("aria-label", rotulo);

    /* A página atual fica marcada (aria-current) e o botão desativado;
       "Anterior"/"Seguinte" ficam desativados na primeira/última página */
    if (destino === paginaAtual) {
      b.disabled = true;
      if (texto === String(destino)) {
        b.setAttribute("aria-current", "page");
      }
    }

    /* Ao clicar: muda de página, mostra os resultados e sobe até ao início da lista */
    b.addEventListener("click", () => {
      paginaAtual = destino;
      mostrarResultados();
      contagem.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    paginacao.append(b);
  }

  /* Botão "Anterior", um botão por página e botão "Seguinte" */
  botao("‹ Anterior", Math.max(1, paginaAtual - 1), "Página anterior");
  for (let n = 1; n <= totalPaginas; n++) {
    botao(String(n), n, `Página ${n}`);
  }
  botao("Seguinte ›", Math.min(totalPaginas, paginaAtual + 1), "Página seguinte");
}

/* ---------- Eventos ---------- */

/* Botão "Aplicar": filtra sem recarregar a página e volta à primeira página */
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  paginaAtual = 1;
  mostrarResultados();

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
    paginaAtual = 1;
    mostrarResultados();
  }, 0);
});

/* "Ordenar por": reordena logo ao mudar a opção e volta à primeira página */
ordenar.addEventListener("change", () => {
  paginaAtual = 1;
  mostrarResultados();
});

/* ---------- Pesquisa rápida vinda da página Início ---------- */

/* Lê a marca e o modelo do endereço (ex.: veiculos.html?marca=BMW&modelo=serie-1) */
const parametros = new URLSearchParams(window.location.search);
const marcaPesquisa = parametros.get("marca") || "";
const modeloPesquisa = parametros.get("modelo") || "";

/* Se a página abriu a partir da pesquisa rápida: escolhe essa marca e esse modelo nos filtros */
if (marcaPesquisa || modeloPesquisa) {
  form.marca.value = marcaPesquisa;
  atualizarModelos();
  form.modelo.value = modeloPesquisa;
}

/* Mostra os resultados pela primeira vez (já com a pesquisa rápida, se existir),
   depois de a base de dados abrir */
bdPronta.then(mostrarResultados);
