console.log("Script index.js carregado com sucesso!");

// Seleciona todos os perfis
const profiles = document.querySelectorAll('[class^="perfil"]'); // Seleciona elementos com classe começando por "perfil"

// Adiciona evento de clique para cada perfil
profiles.forEach((profile) => {
    const link = profile.querySelector('a');
    const img = profile.querySelector('img');
    const name = profile.querySelector('p').textContent;

    link.addEventListener('click', () => {
        // Armazena o nome e a imagem no localStorage
        localStorage.setItem('perfilAtivoNome', name);
        localStorage.setItem('perfilAtivoImagem', img.src);
        console.log(`Perfil ativo armazenado: ${name}, imagem: ${img.src}`);
    });
});