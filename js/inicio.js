/* ==========================================================================
   GaragemFácil — Página Início (index.html)
   Pesquisa rápida: a lista "Modelo" mostra só os modelos da marca escolhida.
   A função ligarMarcaModelo() está em js/modelos.js (carregado antes deste ficheiro).
   Ao carregar em "Pesquisar", o formulário abre veiculos.html?marca=...&modelo=...
   e a página Veículos mostra só os carros dessa marca e desse modelo.
   ========================================================================== */

/* Liga a lista "Marca" à lista "Modelo" da pesquisa rápida */
ligarMarcaModelo(document.querySelector("#marca"), document.querySelector("#modelo"));
