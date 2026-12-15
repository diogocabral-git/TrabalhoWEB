/* ==========================================================================
   GaragemFácil — Página Início (index.html)
   1) Pesquisa rápida: a lista "Modelo" mostra só os modelos da marca escolhida.
      A função ligarMarcaModelo() está em js/modelos.js (carregado antes deste ficheiro).
      Ao carregar em "Pesquisar", o formulário abre veiculos.html?marca=...&modelo=...
      e a página Veículos mostra só os carros dessa marca e desse modelo.
   2) Veículos em destaque: cria os cartões dos carros com "destaque: true"
      (dados lidos da base de dados pelo js/bd.js, cartão criado por criarCartao() em js/cartoes.js).
   ========================================================================== */

/* Liga a lista "Marca" à lista "Modelo" da pesquisa rápida */
ligarMarcaModelo(document.querySelector("#marca"), document.querySelector("#modelo"));

/* Espera que a base de dados abra (js/bd.js) e depois escolhe só os carros
   em destaque e põe um cartão de cada um na grelha */
const listaDestaques = document.querySelector("#lista-destaques");
bdPronta.then(() => {
  VEICULOS
    .filter((veiculo) => veiculo.destaque)
    .forEach((veiculo) => listaDestaques.append(criarCartao(veiculo)));
});
