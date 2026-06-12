// Seleciona todos os botões de reação da página
const botoes = document.querySelectorAll(".botao-reacao");

// Passa por cada botão adicionando o evento de clique de forma independente
botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {
        // Encontra a tag <span> de número dentro do botão clicado
        let textoContador = botao.querySelector("span");
        
        // Pega o valor atual, transforma em número e soma +1
        let contagemAtual = parseInt(textoContador.textContent);
        textoContador.textContent = contagemAtual + 1;
    });
});