// ==========================================================
// GaragemFácil · Comparador de veículos (comparar.html)
// Enche as duas listas com os carros da base de dados (js/bd.js)
// e mostra uma tabela com as características lado a lado.
// O endereço pode trazer os carros escolhidos:
//   comparar.html?a=bmw-serie-1-116d&b=bmw-serie-1-118d
// ==========================================================

/* Elementos da página: as duas listas, os títulos das colunas e o corpo da tabela */
const selectA = document.querySelector("#carro-a");
const selectB = document.querySelector("#carro-b");
const nomeA = document.querySelector("#nome-a");
const nomeB = document.querySelector("#nome-b");
const corpo = document.querySelector("#corpo-comparar");

/* Tudo o resto só corre depois de a base de dados abrir (js/bd.js) */
bdPronta.then(() => {
  /* Cria uma <option> por carro em cada lista (o value é o id do carro) */
  VEICULOS.forEach((carro) => {
    const texto = `${carro.marca} ${carro.modelo} ${carro.versao}`;
    selectA.add(new Option(texto, carro.id));
    selectB.add(new Option(texto, carro.id));
  });

  /* Escolhe os carros iniciais: os do endereço (?a=...&b=...) ou, se faltarem, os dois primeiros */
  const parametros = new URLSearchParams(window.location.search);
  selectA.value = parametros.get("a") || VEICULOS[0].id;
  selectB.value = parametros.get("b") || VEICULOS[1].id;

  /* Se o id do endereço não existir, a lista fica vazia: nesse caso volta ao primeiro carro */
  if (selectA.selectedIndex === -1) selectA.selectedIndex = 0;
  if (selectB.selectedIndex === -1) selectB.selectedIndex = 1;

  /* Linhas da tabela: rótulo, função que tira o valor do carro e, nas que se podem
     comparar, qual é o melhor ("menor" ou "maior") para o pintar de verde */
  const LINHAS = [
    { rotulo: "Preço", valor: (c) => `${formatarNumero(c.preco)} €`, numero: (c) => c.preco, melhor: "menor" },
    { rotulo: "Ano", valor: (c) => c.ano, numero: (c) => c.ano, melhor: "maior" },
    { rotulo: "Quilómetros", valor: (c) => `${formatarNumero(c.km)} km`, numero: (c) => c.km, melhor: "menor" },
    { rotulo: "Combustível", valor: (c) => c.combustivel },
    { rotulo: "Caixa", valor: (c) => c.caixa },
    { rotulo: "Potência", valor: (c) => c.potencia },
    { rotulo: "Cilindrada", valor: (c) => c.cilindrada },
    { rotulo: "Portas", valor: (c) => c.portas },
    { rotulo: "Cor", valor: (c) => c.cor },
    { rotulo: "Estado", valor: (c) => (c.reservado ? "Reservado" : "Disponível") }
  ];

  /* Cria uma célula <td>; "melhor" = true acrescenta a classe que a pinta de verde */
  function celula(conteudo, melhor) {
    const td = document.createElement("td");
    td.textContent = conteudo;
    if (melhor) {
      td.classList.add("melhor");
    }
    return td;
  }

  /* Volta a desenhar a tabela com os dois carros escolhidos */
  function mostrarComparacao() {
    /* Procura na lista os dois carros escolhidos */
    const a = VEICULOS.find((carro) => carro.id === selectA.value);
    const b = VEICULOS.find((carro) => carro.id === selectB.value);

    /* Títulos das colunas: nome completo do carro com link para a página de detalhe */
    nomeA.innerHTML = `<a href="veiculo.html?id=${a.id}">${a.marca} ${a.modelo} ${a.versao}</a>`;
    nomeB.innerHTML = `<a href="veiculo.html?id=${b.id}">${b.marca} ${b.modelo} ${b.versao}</a>`;

    /* Apaga as linhas antigas */
    corpo.replaceChildren();

    /* Primeira linha: a foto de cada carro (caminho lido da tabela "fotos", vista "cartao") */
    const linhaFotos = document.createElement("tr");
    linhaFotos.innerHTML = `
      <th scope="row">Foto</th>
      <td><img src="${fotoDoVeiculo(a, "cartao")}" alt="${a.marca} ${a.modelo}" width="600" height="450"></td>
      <td><img src="${fotoDoVeiculo(b, "cartao")}" alt="${b.marca} ${b.modelo}" width="600" height="450"></td>`;
    corpo.append(linhaFotos);

    /* Uma linha por característica */
    LINHAS.forEach((linha) => {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = linha.rotulo;

      /* Nas linhas com "melhor", compara os números e marca o vencedor (se forem iguais, nenhum) */
      let melhorA = false;
      let melhorB = false;
      if (linha.melhor) {
        const na = linha.numero(a);
        const nb = linha.numero(b);
        if (na !== nb) {
          const aGanha = linha.melhor === "menor" ? na < nb : na > nb;
          melhorA = aGanha;
          melhorB = !aGanha;
        }
      }

      tr.append(th, celula(linha.valor(a), melhorA), celula(linha.valor(b), melhorB));
      corpo.append(tr);
    });
  }

  /* Sempre que se muda um dos carros, a tabela é atualizada */
  selectA.addEventListener("change", mostrarComparacao);
  selectB.addEventListener("change", mostrarComparacao);

  /* Mostra a comparação logo ao abrir a página */
  mostrarComparacao();
});
