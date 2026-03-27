// Seleciona o botão de alternância de tema
const themeToggleButton = document.getElementById('theme-toggle');

// Adiciona um ouvinte de evento para o clique no botão
themeToggleButton.addEventListener('click', () => {
    // Alterna a classe 'light-mode' no elemento body
    document.body.classList.toggle('light-mode');

    // Atualiza o ícone do botão com base no tema atual
    if (document.body.classList.contains('light-mode')) {
        themeToggleButton.textContent = '☀️'; // Sol para modo claro
    } else {
        themeToggleButton.textContent = '🌙'; // Lua para modo escuro
    }
});

// Define o ícone inicial (modo escuro por padrão)
themeToggleButton.textContent = '🌙';