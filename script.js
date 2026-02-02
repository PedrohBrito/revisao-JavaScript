// Seleciona o elemento que mostra o número na tela
const mostrador = document.getElementById('valor-contador');

// Variável para guardar o valor atual
let contagem = 0;

// Função para aumentar
function adicionarClique() {
    contagem++;
    atualizarTela();
}

// Função para zerar
function zerarContador() {
    contagem = 0;
    atualizarTela();
}

// Função auxiliar para mudar o texto
function atualizarTela() {
    mostrador.innerText = contagem;
    
    // Pequena animação: muda a cor se passar de 10 (opcional)
    if (contagem > 10) {
        mostrador.style.color = "#6c5ce7"; // Fica roxo
    } else {
        mostrador.style.color = "#2d3436"; // Volta ao cinza
    }
}