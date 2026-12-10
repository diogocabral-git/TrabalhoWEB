/* ==========================================================================
   GaragemFácil — Validação dos formulários de contacto
   Usado em contactos.html e veiculo.html (formulários com a classe .form-validado).
   - As regras estão no HTML (required, type="email", pattern, minlength).
   - Este ficheiro mostra a mensagem de erro em texto por baixo de cada campo
     e, se estiver tudo certo, mostra a mensagem de sucesso.
   ========================================================================== */

/* ---------- Mensagens de erro ---------- */

/* Escolhe a mensagem de erro certa para um campo, conforme a regra que falhou.
   O "validity" é preenchido pelo browser a partir dos atributos do HTML */
function mensagemDeErro(campo) {
  const estado = campo.validity;

  if (estado.valueMissing) {
    return "Preenche este campo.";
  }
  if (estado.typeMismatch && campo.type === "email") {
    return "Indica um email válido, ex.: nome@dominio.pt";
  }
  if (estado.patternMismatch && campo.type === "tel") {
    return "Indica um telefone com 9 dígitos, ex.: 912345678";
  }
  if (estado.tooShort) {
    return `Escreve pelo menos ${campo.minLength} caracteres.`;
  }
  return "";
}

/* Verifica um campo: escreve a mensagem no <p class="erro"> ligado pelo aria-describedby
   e marca o .campo com a classe .campo--erro (borda vermelha). Devolve true se estiver válido */
function validarCampo(campo) {
  const caixaErro = document.getElementById(campo.getAttribute("aria-describedby"));
  const mensagem = mensagemDeErro(campo);

  /* Escreve (ou apaga) a mensagem de erro por baixo do campo */
  if (caixaErro) {
    caixaErro.textContent = mensagem;
  }

  /* Marca o campo como inválido para o CSS e para os leitores de ecrã */
  campo.closest(".campo").classList.toggle("campo--erro", mensagem !== "");
  campo.setAttribute("aria-invalid", mensagem !== "" ? "true" : "false");

  return mensagem === "";
}

/* ---------- Ligar a validação a cada formulário ---------- */

/* Procura todos os formulários com validação na página (pode haver mais do que um) */
const formularios = document.querySelectorAll(".form-validado");

formularios.forEach((formulario) => {
  /* Campos que têm uma caixa de erro (os que têm regras para validar) */
  const campos = formulario.querySelectorAll("[aria-describedby]");
  const sucesso = formulario.querySelector(".form-sucesso");

  /* Ao sair de um campo, verifica-o; depois de haver erro, volta a verificar enquanto se escreve */
  campos.forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (campo.getAttribute("aria-invalid") === "true") {
        validarCampo(campo);
      }
    });
  });

  /* Ao enviar: verifica todos os campos e só aceita se estiverem todos válidos */
  formulario.addEventListener("submit", (evento) => {
    /* Não envia a página para lado nenhum (o site ainda não tem servidor) */
    evento.preventDefault();
    sucesso.textContent = "";

    /* Verifica todos os campos (sem parar no primeiro) e guarda o primeiro com erro */
    let primeiroErro = null;
    campos.forEach((campo) => {
      if (!validarCampo(campo) && !primeiroErro) {
        primeiroErro = campo;
      }
    });

    /* Se houver erros, põe o foco no primeiro campo errado para o utilizador o corrigir */
    if (primeiroErro) {
      primeiroErro.focus();
      return;
    }

    /* Tudo certo: mostra a mensagem de sucesso (anunciada pelo aria-live) e limpa o formulário */
    const nome = formulario.querySelector("#nome").value.trim();
    sucesso.textContent = `Obrigado, ${nome}! Recebemos a tua mensagem e respondemos em breve.`;
    formulario.reset();
  });
});
