
const experiencia = document.getElementById("experiencia");
const envelope = document.getElementById("envelope");
const abrirEnvelope = document.getElementById("abrirEnvelope");

const botaoConvite = document.getElementById("botaoConvite");
const detalhes = document.getElementById("detalhes");
const botaoConfirmar = document.getElementById("confirmar");
const botaoRecusar = document.getElementById("recusar");
const resposta = document.getElementById("resposta");
const areaConfetes = document.getElementById("confetes");

let conviteAberto = false;

// ABRIR O ENVELOPE
abrirEnvelope.addEventListener("click", function () {

    if (conviteAberto) return;

    conviteAberto = true;

    envelope.classList.add("aberto");

    setTimeout(function () {
        experiencia.classList.add("aberto");
    }, 900);

});

// ABRIR E FECHAR DETALHES
botaoConvite.addEventListener("click", function () {

    detalhes.classList.toggle("ativo");

    if (detalhes.classList.contains("ativo")) {
        botaoConvite.textContent = "CLOSE INVITATION ✉";
    } else {
        botaoConvite.textContent = "DISCOVER THE DETAILS ✉";
    }

});

// CONFIRMAR PRESENÇA
botaoConfirmar.addEventListener("click", function () {

    resposta.textContent =
        "Ebaaaaaaaaaaaa!!!";

    soltarConfetes();

});

// RECUSAR
botaoRecusar.addEventListener("click", function () {

    resposta.textContent =
        "Vou fingir que não vi essa resposta. ";

});

// CONFETES
function soltarConfetes() {

    const elementos = ["♡", "✦", "✨"];

    for (let i = 0; i < 45; i++) {

        const confete = document.createElement("span");

        confete.classList.add("confete");

        confete.textContent =
            elementos[Math.floor(Math.random() * elementos.length)];

        confete.style.left = Math.random() * 100 + "%";

        confete.style.animationDelay =
            Math.random() * 1.5 + "s";

        areaConfetes.appendChild(confete);

        setTimeout(function () {
            confete.remove();
        }, 4500);

    }
}
