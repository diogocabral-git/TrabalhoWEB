// ==========================================================
// GaragemFácil · Base de dados (SQLite no browser)
// Abre o ficheiro bd/garagemfacil.db com a biblioteca sql.js
// (js/vendor/sql-wasm.js) e lê os carros com consultas SQL.
// Os outros scripts esperam pela promessa "bdPronta" e depois
// usam a lista VEICULOS, que fica com um objeto por carro.
// Nota: o browser só deixa ler o .db com o site num servidor
// (Live Server no VS Code ou GitHub Pages), não com duplo clique.
// ==========================================================

/* Lista de carros lida da base de dados (fica vazia até a base de dados abrir) */
let VEICULOS = [];

/* Escreve um número com espaço nos milhares (ex.: 120000 → "120 000").
   Usada nos cartões, na página de detalhe e no comparador.
   A expressão regular encontra cada posição seguida de grupos de 3 dígitos */
function formatarNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* Devolve o caminho de uma foto do carro, guardado na tabela "fotos"
   (ex.: fotoDoVeiculo(carro, "cartao") → "img/veiculos/renault-clio-1-0-tce.webp") */
function fotoDoVeiculo(veiculo, vista) {
  return veiculo.fotos.find((foto) => foto.vista === vista).ficheiro;
}

/* Corre uma consulta SQL e devolve as linhas como objetos
   (ex.: { id: "renault-clio-1-0-tce", ano: 2021, ... }) */
function consultar(bd, sql) {
  const consulta = bd.prepare(sql);
  const linhas = [];
  /* step() avança uma linha de cada vez; getAsObject() devolve essa linha como objeto */
  while (consulta.step()) {
    linhas.push(consulta.getAsObject());
  }
  consulta.free();
  return linhas;
}

/* Abre a base de dados e monta a lista de carros */
async function carregarBaseDeDados() {
  /* 1) Carrega a biblioteca sql.js; o locateFile diz onde está o ficheiro .wasm */
  const SQL = await initSqlJs({ locateFile: (ficheiro) => `js/vendor/${ficheiro}` });

  /* 2) Descarrega o ficheiro da base de dados e abre-o */
  const resposta = await fetch("bd/garagemfacil.db");
  if (!resposta.ok) {
    throw new Error(`Não foi possível descarregar a base de dados (${resposta.status})`);
  }
  const bd = new SQL.Database(new Uint8Array(await resposta.arrayBuffer()));

  /* 3) Carros com o nome da marca e do modelo: o JOIN liga veiculos → modelos → marcas
        pelas chaves estrangeiras modelo_id e marca_id */
  const carros = consultar(bd, `
    SELECT v.*, ma.nome AS marca, mo.nome AS modelo
    FROM veiculos v
    JOIN modelos mo ON mo.id = v.modelo_id
    JOIN marcas ma ON ma.id = mo.marca_id
    ORDER BY v.rowid`);

  /* 4) Equipamento e fotos de todos os carros (tabelas 1:N ligadas por veiculo_id) */
  const equipamentos = consultar(bd, "SELECT veiculo_id, descricao FROM equipamentos ORDER BY id");
  const fotos = consultar(bd, "SELECT veiculo_id, vista, ficheiro FROM fotos ORDER BY veiculo_id, ordem");

  /* 5) Junta a cada carro o seu equipamento e as suas fotos, e converte os 0/1 em true/false */
  VEICULOS = carros.map((carro) => ({
    ...carro,
    destaque: carro.destaque === 1,
    reservado: carro.reservado === 1,
    equipamento: equipamentos
      .filter((item) => item.veiculo_id === carro.id)
      .map((item) => item.descricao),
    fotos: fotos.filter((foto) => foto.veiculo_id === carro.id)
  }));

  /* A base de dados já não é precisa: fecha-a para libertar memória */
  bd.close();
  return VEICULOS;
}

/* Promessa partilhada: as páginas fazem bdPronta.then(...) para esperar pelos dados.
   Se falhar, mostra um aviso no topo do conteúdo da página */
const bdPronta = carregarBaseDeDados().catch((erro) => {
  console.error(erro);
  const aviso = document.createElement("p");
  aviso.className = "aviso-bd";
  aviso.setAttribute("role", "alert");
  aviso.textContent =
    "Não foi possível abrir a base de dados. Abra o site com o Live Server ou no GitHub Pages.";
  document.querySelector("main").prepend(aviso);
  return [];
});
