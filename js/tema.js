// ==========================================================
// GaragemFácil · Modo escuro
// Carregado no <head> SEM "defer", para o tema ser aplicado
// antes de a página aparecer (assim não pisca em branco).
// O tema escolhido fica guardado no localStorage; se ainda não
// houver escolha, segue a preferência do sistema operativo.
// ==========================================================

/* Nome da "gaveta" do localStorage onde fica o tema escolhido */
const CHAVE_TEMA = "garagemfacil-tema";

/* Tema inicial: o guardado ou, se não houver, o do sistema (prefers-color-scheme) */
const temaGuardado = localStorage.getItem(CHAVE_TEMA);
const sistemaEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
const temaInicial = temaGuardado || (sistemaEscuro ? "escuro" : "claro");

/* Aplica o tema pondo o atributo data-tema no <html>; o CSS muda as cores com [data-tema="escuro"] */
document.documentElement.dataset.tema = temaInicial;

/* O botão só existe depois de o HTML carregar, por isso espera pelo DOMContentLoaded */
document.addEventListener("DOMContentLoaded", () => {
  const botaoTema = document.querySelector(".tema-toggle");
  if (!botaoTema) {
    return;
  }

  /* Atualiza o ícone, o aria-pressed e o texto lido pelos leitores de ecrã */
  function mostrarEstado() {
    const escuro = document.documentElement.dataset.tema === "escuro";
    botaoTema.setAttribute("aria-pressed", escuro);
    botaoTema.setAttribute("aria-label", escuro ? "Desativar modo escuro" : "Ativar modo escuro");
    botaoTema.textContent = escuro ? "☀" : "☾";
  }

  /* Ao clicar: troca de tema, guarda a escolha e atualiza o botão */
  botaoTema.addEventListener("click", () => {
    const novoTema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novoTema;
    localStorage.setItem(CHAVE_TEMA, novoTema);
    mostrarEstado();
  });

  /* Estado certo logo ao abrir a página */
  mostrarEstado();
});
