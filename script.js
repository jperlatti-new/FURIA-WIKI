let cardContainer = document.querySelector(".card-container");
let dados = [];
let currentLang = 'pt'; // Guarda o idioma atual

// Objeto para armazenar as traduções dos elementos estáticos
const translations = {
    en: {
        'page-title': 'FURIA WIKI',
        'wiki-title': 'FURIA WIKI',
        'caixa-busca': 'enter a title',
        'botao-busca': 'Search',
        'footer-link-1': 'furia instagram',
        'footer-link-2': 'ranking'
    },
    pt: {
        'page-title': 'FURIA WIKI',
        'wiki-title': 'FURIA WIKI',
        'caixa-busca': 'digite um titulo',
        'botao-busca': 'Buscar',
        'footer-link-1': 'furia instagram',
        'footer-link-2': 'ranking'
    }
};

// Função para alterar o idioma da página
function changeLanguage(lang, clickedButton) {
    currentLang = lang; // Atualiza o idioma atual
    document.documentElement.lang = lang;

    // Atualiza a classe 'active' nos botões
    document.querySelectorAll('.language-selector button').forEach(button => {
        button.classList.remove('active');
    });
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    // Re-renderiza tudo com o novo idioma
    iniciarBusca();
}

// 1. Carrega os dados do JSON e renderiza tudo na tela uma vez.
async function carregarDados() {
   let respostas = await fetch("data.json");
   dados = await respostas.json();
   renderizarCards(dados);
}

// 2. Esta função é chamada pelo botão "Buscar" no HTML.
function iniciarBusca() {
   // Pega o valor atual do campo de busca e converte para minúsculas.
   const caixaBusca = document.getElementById("caixa-busca");

   // Traduz os elementos estáticos da página
   for (const id in translations[currentLang]) {
        const element = document.getElementById(id);
        if (element) {
            if (element.tagName === 'INPUT') element.placeholder = translations[currentLang][id];
            else element.textContent = translations[currentLang][id];
        }
    }

   const termoBusca = caixaBusca.value.toLowerCase();

   // Filtra o array 'dados' (que já foi carregado)
   const dadosFiltrados = dados.filter(dado =>
      dado.nome[currentLang].toLowerCase().includes(termoBusca) ||
      dado.descriçao[currentLang].toLowerCase().includes(termoBusca)
   );

   // Renderiza apenas os cards que passaram no filtro.
   renderizarCards(dadosFiltrados);
}

function renderizarCards(cardsParaRenderizar) {
   cardContainer.innerHTML = ""; // Limpa os cards existentes

   // Usamos forEach para ter acesso ao índice de cada item
   cardsParaRenderizar.forEach((dado, index) => {
      let article = document.createElement("article");
      article.classList.add("card");

      // Calcula um atraso para a animação de cada card (100ms por card)
      article.style.animationDelay = `${index * 100}ms`;

      // Adiciona a classe 'no-invert' se a imagem não for o logo padrão
      const imageClass = dado.imagem !== 'Furia_Esports_logo.png' ? 'card-image no-invert' : 'card-image';

      article.innerHTML = `
        <img src="${dado.imagem}" alt="Ícone para ${dado.nome[currentLang]}" class="${imageClass}">
        <h2>${dado.nome[currentLang]}</h2>
        <p>${dado.descriçao[currentLang]}</p>
        <a href="${dado.link}" target="_blank">${dado.botaodolink[currentLang]}</a>
      `;
      cardContainer.appendChild(article);
   });
}

// 3. Chama a função para carregar os dados assim que a página é aberta.
document.addEventListener('DOMContentLoaded', () => {
    // Detecta o idioma do navegador para definir o estado inicial
    const userLang = navigator.language || navigator.userLanguage;
    const langToSet = userLang.startsWith('pt') ? 'pt' : 'en';
    
    // Encontra o botão correspondente para ativá-lo visualmente
    const buttonToActivate = document.querySelector(`.language-selector button[onclick*="'${langToSet}'"]`);
    
    // Define o idioma e carrega os dados
    currentLang = langToSet;
    changeLanguage(langToSet, buttonToActivate);
    carregarDados();
});