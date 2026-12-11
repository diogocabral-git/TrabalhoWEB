// ==========================================================
// GaragemFácil · Favoritos
// Guarda no browser (localStorage) a lista de ids dos carros
// marcados com o coração. Os dados ficam guardados mesmo
// depois de fechar o browser.
// ==========================================================

/* Nome da "gaveta" do localStorage onde fica a lista de favoritos */
const CHAVE_FAVORITOS = "garagemfacil-favoritos";

/* Lê a lista de favoritos. O localStorage só guarda texto, por isso a lista
   está guardada em JSON e o JSON.parse volta a transformá-la num array.
   Se ainda não houver nada guardado, devolve uma lista vazia */
function lerFavoritos() {
  return JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];
}

/* Diz se o carro com este id está nos favoritos (true ou false) */
function eFavorito(id) {
  return lerFavoritos().includes(id);
}

/* Põe o carro nos favoritos ou tira-o, se já lá estava.
   Devolve true se ficou nos favoritos e false se saiu */
function alternarFavorito(id) {
  let favoritos = lerFavoritos();
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter((outro) => outro !== id);
  } else {
    favoritos.push(id);
  }
  /* Guarda a lista atualizada, convertida em texto JSON */
  localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
  return favoritos.includes(id);
}
