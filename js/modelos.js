/* ==========================================================================
   GaragemFácil — Lista de modelos que depende da marca
   Usado na pesquisa rápida da página Início e nos filtros da página Veículos.
   Cada <option> de modelo tem um atributo data-marca com a marca a que pertence
   (ex.: <option value="clio" data-marca="Renault">Clio</option>).
   ========================================================================== */

/* Liga uma lista de marcas a uma lista de modelos: sempre que se escolhe uma marca,
   a lista de modelos passa a mostrar só os modelos dessa marca.
   Devolve a função que atualiza os modelos, para a página a poder chamar outra vez
   (por exemplo, depois de escolher a marca por JavaScript) */
function ligarMarcaModelo(selMarca, selModelo) {
  /* Guarda todas as opções de modelo, tal como estão escritas no HTML */
  const todosModelos = [...selModelo.options];

  /* Volta a encher a lista de modelos só com os da marca escolhida */
  function atualizarModelos() {
    const marca = selMarca.value;
    const escolhido = selModelo.value;

    /* Esvazia a lista e volta a pôr só as opções que interessam:
       a primeira ("Todos", sem data-marca) e os modelos da marca escolhida.
       Se a marca for "Todas" (valor vazio), põe todos os modelos */
    selModelo.innerHTML = "";
    todosModelos.forEach((opcao) => {
      if (!opcao.dataset.marca || !marca || opcao.dataset.marca === marca) {
        selModelo.appendChild(opcao);
      }
    });

    /* Mantém o modelo que estava escolhido; se já não for desta marca, volta a "Todos" */
    selModelo.value = escolhido;
    if (selModelo.selectedIndex === -1) {
      selModelo.selectedIndex = 0;
    }
  }

  /* Atualiza os modelos sempre que se muda a marca, e uma vez logo ao início */
  selMarca.addEventListener("change", atualizarModelos);
  atualizarModelos();

  return atualizarModelos;
}
