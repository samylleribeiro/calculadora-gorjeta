// Função para calcular a gorjeta
function calcular() {
    // 1. Pegar os valores que o usuário digitou
    let valorProduto = parseFloat(document.getElementById('valorProduto').value);
    let gorjeta = parseFloat(document.getElementById('gorjeta').value);
    let resultado = document.getElementById('resultado');

    // 2. Verificar se os campos não estão vazios ou inválidos
   if (isNaN(valorProduto) || isNaN(gorjeta)) {
    resultado.innerText = "Por favor, digite o valor do produto e a porcentagem da gorjeta! ❌";
    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
        resultado.style.color = "#ff8a80"; // 🌟 Vermelho bem clarinho/pastel (perfeito para ler no escuro!)
    } else {
        document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
        resultado.style.color = "#c62828"; // Vermelho escuro
    } 
    
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('valorProduto').focus(); 
    return;
}

    // 3. Limpar estilos de erro caso o cálculo seja feito com sucesso
    document.body.style.backgroundColor = ""; 
    resultado.style.color = "";

    // 4. Calcular a gorjeta
    let valorGorjeta = valorProduto * gorjeta / 100;
    let valorTotal = valorProduto + valorGorjeta; // somando tudo

    // 5. Mostrar o valor na tela (Ajustado os </strong>)
    resultado.innerHTML = `
        Valor do Produto: <strong>R$ ${valorProduto.toFixed(2)}</strong><br>
        Valor da Gorjeta: <strong>R$ ${valorGorjeta.toFixed(2)}</strong><br>
        Total com Gorjeta: <strong>R$ ${valorTotal.toFixed(2)}</strong>
    `;
    // Caixinha branca so quando tiver resultado
    document.querySelector('.container-resultado').style.display = 'block';
}

// Função limpar campos
function limpar () {
document.getElementById('valorProduto').value = "";      // limpa o valor do produto
document.getElementById('gorjeta').value = "";           // limpa a porcentagem da gorjeta
document.getElementById('resultado').innerHTML = "";     // limpa o resultado na tela
document.body.style.backgroundColor = "";                // limpa a cor de fundo
document.getElementById('resultado').style.color = "";   // limpa a cor da letra
document.getElementById('valorProduto').focus();         // direciona para adicionar o valor do produto
document.querySelector('.container-resultado').style.display = 'none';    // esconde caixinha branca
}

// função do botão de modo noturno
function toggleDarkMode() {
   // lida e desliga o modo noturno
   document.body.classList.toggle("dark-mode");
   // 2. Pega o botão lá no HTML pelo ID dele
    let botao = document.getElementById("btn-noturno");   
    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; //  o botão vira Sol
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
    }
}