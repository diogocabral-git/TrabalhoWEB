// ==========================================================
// GaragemFácil · Página de detalhe do veículo (veiculo.html)
// 1) Lê o "id" do endereço (ex.: veiculo.html?id=bmw-serie-1-118d),
//    procura esse carro na lista VEICULOS (lida da base de dados pelo js/bd.js)
//    e preenche a página com os dados e as fotos dele.
// 2) Galeria: ao clicar numa miniatura, mostra essa foto no
//    espaço principal e marca a miniatura como selecionada.
// ==========================================================

/* A função formatarNumero() está em js/bd.js */

/* Texto curto de cada vista, usado no "alt" da foto principal */
const DESCRICAO_VISTAS = {
  frente: "visto de frente",
  lateral: "visto de lado",
  traseira: "visto de trás",
  interior: "visto por dentro (interior)"
};

/* Tudo o resto só corre depois de a base de dados abrir (js/bd.js) */
bdPronta.then(() => {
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

    /* Carro reservado: mostra a etiqueta e o aviso, e muda a mensagem
       do formulário para pedir que avisem se o carro voltar a ficar livre */
    if (veiculo.reservado) {
      document.querySelector("#etiqueta-reservado").hidden = false;
      document.querySelector("#aviso-reservado").hidden = false;
      document.querySelector("#mensagem").value =
        `Olá, vi que o ${nomeCompleto} (${veiculo.ano}) está reservado. Podem avisar-me se voltar a ficar disponível?`;
    }

    /* Fotos: cada miniatura sabe a sua vista (data-vista) e vai buscar
       a foto dessa vista à lista de fotos do carro (tabela "fotos") */
    document.querySelectorAll(".miniatura").forEach((botao) => {
      const vista = botao.dataset.vista;
      /* Caminho da foto desta vista, guardado na tabela "fotos" da base de dados */
      const caminho = veiculo.fotos.find((foto) => foto.vista === vista).ficheiro;
      botao.dataset.foto = caminho;
      botao.dataset.alt = `${nome} ${DESCRICAO_VISTAS[vista]}`;
      botao.querySelector("img").src = caminho;
    });

    /* Foto principal: começa sempre pela vista da frente */
    const principal = document.querySelector("#foto-principal");
    principal.src = veiculo.fotos.find((foto) => foto.vista === "frente").ficheiro;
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

  /* ---------- Favoritos ---------- */

  /* Carro mostrado na página: o pedido no endereço ou, se não houver, o primeiro da lista (o Golf do HTML) */
  const carroDaPagina = veiculo || VEICULOS[0];

  /* Se a base de dados não abriu, não há carros: para aqui */
  if (!carroDaPagina) {
    return;
  }
  const botaoFavorito = document.querySelector("#botao-favorito");

  /* Atualiza o texto do botão conforme o carro está ou não nos favoritos */
  function mostrarEstadoFavorito() {
    const favorito = eFavorito(carroDaPagina.id);
    botaoFavorito.setAttribute("aria-pressed", favorito);
    botaoFavorito.textContent = favorito ? "♥ Nos favoritos" : "♡ Guardar nos favoritos";
  }

  /* Ao clicar, põe ou tira dos favoritos e atualiza o botão */
  botaoFavorito.addEventListener("click", () => {
    alternarFavorito(carroDaPagina.id);
    mostrarEstadoFavorito();
  });

  /* Mostra o estado certo logo ao abrir a página */
  mostrarEstadoFavorito();

  /* ---------- Comparador ---------- */

  /* O link "Comparar com outro carro" leva este carro já escolhido como 1.º carro */
  document.querySelector("#link-comparar").href = `comparar.html?a=${carroDaPagina.id}`;

  /* ---------- Simulador de crédito ---------- */

  /* Taxa de juro anual usada no simulador (7,5%) */
  const TAXA_ANUAL = 0.075;

  /* Campos do simulador e sítios onde se escreve o resultado */
  const campoEntrada = document.querySelector("#entrada");
  const campoPrazo = document.querySelector("#prazo");
  const saidaPrestacao = document.querySelector("#prestacao");
  const notaSimulador = document.querySelector("#simulador-nota");

  /* Calcula e mostra a prestação mensal com a fórmula das prestações constantes:
     prestação = capital × i / (1 − (1 + i)^−n), com i = taxa mensal e n = número de meses */
  function calcularPrestacao() {
    const preco = carroDaPagina.preco;

    /* A entrada fica entre 0 e o preço do carro (se o campo estiver vazio, conta como 0) */
    const entrada = Math.min(Math.max(Number(campoEntrada.value) || 0, 0), preco);
    const meses = Number(campoPrazo.value);
    const capital = preco - entrada;
    const taxaMensal = TAXA_ANUAL / 12;

    /* Prestação arredondada às unidades; se a entrada pagar tudo, a prestação é 0 */
    const prestacao = capital > 0
      ? capital * taxaMensal / (1 - Math.pow(1 + taxaMensal, -meses))
      : 0;

    /* Mostra o resultado e a nota com o valor financiado e o total pago */
    saidaPrestacao.textContent = `${formatarNumero(Math.round(prestacao))} €/mês`;
    notaSimulador.textContent =
      `Valor financiado: ${formatarNumero(capital)} € · Total pago em prestações: ` +
      `${formatarNumero(Math.round(prestacao * meses))} €. Valores indicativos, com TAN de 7,5%.`;
  }

  /* Recalcula sempre que se escreve na entrada ou se muda o prazo */
  campoEntrada.addEventListener("input", calcularPrestacao);
  campoPrazo.addEventListener("change", calcularPrestacao);

  /* Não deixa o formulário ser enviado (ex.: ao carregar Enter na entrada) */
  document.querySelector("#simulador").addEventListener("submit", (evento) => evento.preventDefault());

  /* Primeiro cálculo, logo ao abrir a página */
  calcularPrestacao();
});
