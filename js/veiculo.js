// ==========================================================
// GaragemFácil · Página de detalhe do veículo (veiculo.html)
// 1) Lê o "id" do endereço (ex.: veiculo.html?id=bmw-serie-1-118d),
//    procura esse carro na lista VEICULOS (js/dados-veiculos.js)
//    e preenche a página com os dados e as fotos dele.
// 2) Galeria: ao clicar numa miniatura, mostra essa foto no
//    espaço principal e marca a miniatura como selecionada.
// ==========================================================

/* ---------- Funções de formatação ---------- */

/* Escreve um número com espaço nos milhares (ex.: 120000 → "120 000").
   A expressão regular encontra cada posição seguida de grupos de 3 dígitos */
function formatarNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* Texto curto de cada vista, usado no "alt" da foto principal */
const DESCRICAO_VISTAS = {
  frente: "visto de frente",
  lateral: "visto de lado",
  traseira: "visto de trás",
  interior: "visto por dentro (interior)"
};

/* ---------- Escolher o carro a mostrar ---------- */

/* Lê o id do endereço e procura o carro com esse id na lista */
const idPedido = new URLSearchParams(window.location.search).get("id");
const veiculo = VEICULOS.find((carro) => carro.id === idPedido);

/* Se o endereço tem um id que não existe, mostra o aviso
   (a página continua a mostrar o carro que já está no HTML) */
if (idPedido && !veiculo) {
  document.querySelector("#aviso-veiculo").hidden = false;
}

/* ---------- Preencher a página com os dados do carro ---------- */

/* Só preenche se encontrou o carro pedido */
if (veiculo) {
  /* Nome curto (marca + modelo) e nome completo (com a versão) */
  const nome = `${veiculo.marca} ${veiculo.modelo}`;
  const nomeCompleto = `${nome} ${veiculo.versao}`;

  /* Título do separador do browser e último item do caminho (breadcrumb) */
  document.title = `${nomeCompleto} | GaragemFácil`;
  document.querySelector("#caminho-veiculo").textContent = nome;

  /* Título principal: marca e modelo, com a versão num <span> por baixo */
  const titulo = document.querySelector("#titulo-veiculo");
  titulo.textContent = `${nome} `;
  const versao = document.createElement("span");
  versao.textContent = veiculo.versao;
  titulo.append(versao);

  /* Preço e as 4 caixas de destaque (na caixa só fica a primeira parte, ex.: "Manual") */
  document.querySelector("#preco-veiculo").textContent = `${formatarNumero(veiculo.preco)} €`;
  document.querySelector("#destaque-ano").textContent = veiculo.ano;
  document.querySelector("#destaque-km").textContent = `${formatarNumero(veiculo.km)} km`;
  document.querySelector("#destaque-combustivel").textContent = veiculo.combustivel;
  document.querySelector("#destaque-caixa").textContent = veiculo.caixa.split(",")[0];

  /* Texto da descrição */
  document.querySelector("#descricao-veiculo").textContent = veiculo.descricao;

  /* Ficha técnica: lista de pares [rótulo, valor], um por linha da tabela */
  const linhasFicha = [
    ["Marca", veiculo.marca],
    ["Modelo", veiculo.modelo],
    ["Versão", veiculo.versao],
    ["Ano", veiculo.ano],
    ["Quilómetros", `${formatarNumero(veiculo.km)} km`],
    ["Combustível", veiculo.combustivel],
    ["Potência", veiculo.potencia],
    ["Cilindrada", veiculo.cilindrada],
    ["Caixa", veiculo.caixa],
    ["Portas", veiculo.portas],
    ["Lugares", veiculo.lugares],
    ["Cor", veiculo.cor]
  ];

  /* Apaga as linhas antigas e cria uma <tr> com <th> e <td> por cada par */
  const ficha = document.querySelector("#ficha-veiculo");
  ficha.replaceChildren();
  linhasFicha.forEach(([rotulo, valor]) => {
    const linha = document.createElement("tr");
    const cabecalho = document.createElement("th");
    cabecalho.scope = "row";
    cabecalho.textContent = rotulo;
    const celula = document.createElement("td");
    celula.textContent = valor;
    linha.append(cabecalho, celula);
    ficha.append(linha);
  });
  document.querySelector("#legenda-ficha").textContent = `Ficha técnica do ${nome}`;

  /* Lista de equipamento: um <li> por item */
  const equipamento = document.querySelector("#equipamento-veiculo");
  equipamento.replaceChildren();
  veiculo.equipamento.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    equipamento.append(li);
  });

  /* Mensagem do formulário já preenchida com este carro */
  document.querySelector("#mensagem").value =
    `Olá, tenho interesse no ${nomeCompleto} (${veiculo.ano}). Ainda está disponível?`;

  /* Fotos: cada miniatura sabe a sua vista (data-vista); o caminho da foto é
     img/veiculos/<id>-<vista>.webp, igual para todos os carros */
  document.querySelectorAll(".miniatura").forEach((botao) => {
    const vista = botao.dataset.vista;
    const caminho = `img/veiculos/${veiculo.id}-${vista}.webp`;
    botao.dataset.foto = caminho;
    botao.dataset.alt = `${nome} ${DESCRICAO_VISTAS[vista]}`;
    botao.querySelector("img").src = caminho;
  });

  /* Foto principal: começa sempre pela vista da frente */
  const principal = document.querySelector("#foto-principal");
  principal.src = `img/veiculos/${veiculo.id}-frente.webp`;
  principal.alt = `${nome} ${DESCRICAO_VISTAS.frente}`;
}

/* ---------- Galeria ---------- */

/* Vai buscar a foto principal e todos os botões das miniaturas */
const fotoPrincipal = document.querySelector("#foto-principal");
const miniaturas = document.querySelectorAll(".miniatura");

/* Para cada miniatura, prepara o que acontece quando se clica nela */
miniaturas.forEach((botao) => {
  botao.addEventListener("click", () => {
    /* Troca a foto principal pela desta miniatura (caminho e descrição
       estão guardados nos atributos data-foto e data-alt do botão) */
    fotoPrincipal.src = botao.dataset.foto;
    fotoPrincipal.alt = botao.dataset.alt;

    /* Tira a seleção de todas as miniaturas... */
    miniaturas.forEach((outra) => {
      outra.classList.remove("ativa");
      outra.setAttribute("aria-pressed", "false");
    });

    /* ...e marca só a que foi clicada (aria-pressed avisa os leitores de ecrã) */
    botao.classList.add("ativa");
    botao.setAttribute("aria-pressed", "true");
  });
});
