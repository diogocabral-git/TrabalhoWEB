/* ==========================================================================
   GaragemFácil — JavaScript comum a todas as páginas
   - Menu hambúrguer (abrir/fechar no telemóvel)
   - Ano atual no rodapé
   O ficheiro é carregado no <head> com "defer", por isso só corre depois
   de o HTML estar todo carregado e já encontra os elementos da página.
   ========================================================================== */

/* ---------- Menu hambúrguer ---------- */

/* Procura o botão hambúrguer e o menu */
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".site-nav");

/* Abre o menu e avisa os leitores de ecrã (aria-expanded) que está aberto */
function abrirMenu() {
  menu.classList.add("aberto");
  botaoMenu.setAttribute("aria-expanded", "true");
  botaoMenu.setAttribute("aria-label", "Fechar menu");
}

/* Fecha o menu e repõe o estado do botão */
function fecharMenu() {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");
}

/* Só liga os eventos se a página tiver botão e menu */
if (botaoMenu && menu) {
  /* Ao carregar no botão: abre o menu se estiver fechado, fecha se estiver aberto */
  botaoMenu.addEventListener("click", () => {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    if (aberto) {
      fecharMenu();
    } else {
      abrirMenu();
    }
  });

  /* Fecha o menu quando se carrega num dos links */
  menu.addEventListener("click", (evento) => {
    if (evento.target.tagName === "A") {
      fecharMenu();
    }
  });

  /* A tecla Escape fecha o menu e devolve o foco ao botão */
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("aberto")) {
      fecharMenu();
      botaoMenu.focus();
    }
  });

  /* Se a janela passar para ecrã largo (768px ou mais) com o menu aberto, repõe o estado inicial */
  window.matchMedia("(min-width: 768px)").addEventListener("change", (evento) => {
    if (evento.matches) {
      fecharMenu();
    }
  });
}

/* ---------- Ano atual no rodapé ---------- */

/* Escreve o ano atual no elemento #ano-atual, se existir na página */
const ano = document.querySelector("#ano-atual");
if (ano) {
  ano.textContent = new Date().getFullYear();
}
