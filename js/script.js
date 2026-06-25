// Funções usadas nas páginas conteudos.html e contato.html

// Quando a página carregar, preparamos o que for necessário
document.addEventListener("DOMContentLoaded", function () {

    // Esconde todos os textos de explicação da página de Conteúdos
    // (só roda se os elementos existirem, ou seja, se estivermos na página certa)
    const textosExplicacao = document.querySelectorAll(".texto-escondido");
    textosExplicacao.forEach(function (texto) {
        texto.classList.add("escondido");
    });

    // Pega o formulário de contato, se existir na página atual
    const formContato = document.getElementById("formContato");

    if (formContato) {
        formContato.addEventListener("submit", function (event) {
            // Impede o envio normal do formulário (não existe backend)
            event.preventDefault();

            // Captura os valores digitados pelo usuário
            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();

            // Validação básica: nome e mensagem não podem estar vazios
            if (nome === "" || mensagem === "") {
                alert("Por favor, preencha pelo menos o nome e a mensagem antes de enviar.");
                return;
            }

            // Se passou pela validação, mostra mensagem de sucesso
            alert("Mensagem enviada com sucesso! Em breve entraremos em contato, " + nome + ".");

            // Limpa os campos do formulário
            formContato.reset();
        });
    }

});

// ===========================================
// Função usada na página conteudos.html
// Alterna a exibição do texto de explicação de cada tópico
// ===========================================
function alternarExplicacao(idElemento) {
    const elemento = document.getElementById(idElemento);
    elemento.classList.toggle("escondido");
}