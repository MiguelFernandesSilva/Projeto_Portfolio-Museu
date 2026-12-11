'use strict'

// Dados 

const projects = [
    {
        title: 'SweetCrafter',
        category: 'E-commerce de doces',
        objective: 'Conectar pessoas que desejam doces personalizados a confeiteiros. O usuário publica os ingredientes que gostaria de encontrar no doce, e os confeiteiros podem entrar em contato para preparar uma criação conforme o pedido.',
        developer: 'Miguel Fernandes Silva',
        url: 'https://miguelfernandessilva.github.io/Projeto-Sweet-Crafter/'
    },
    {
        title: 'Booklyn',
        category: 'E-commerce de livros',
        objective: 'Plataforma de comércio eletrônico voltada à compra e venda de livros.',
        developer: 'Rai Rodrigues de Brito',
        url: 'https://rzin009.github.io/Booklyn/'
    },
    {
        title: 'E-commerce de Vinis',
        category: 'E-commerce de música',
        objective: 'Plataforma de comércio eletrônico para venda de discos de vinil.',
        developer: 'Pedro Pontes Lacerda Oliveira',
        url: 'https://pedroponteslacerda.github.io/Bimestral/bimestral/index.html'
    },
    {
        title: 'O Mentalista',
        category: 'Teste interativo de investigação',
        objective: 'Teste com 10 perguntas de sim ou não que utiliza as respostas para classificar o investigado como inocente, cúmplice, suspeito ou culpado.',
        developer: 'Rai Rodrigues de Brito',
        url: 'https://rzin009.github.io/mentalista/'
    },
    {
        title: 'Polígrafo',
        category: 'Teste interativo de investigação',
        objective: 'Teste com 10 perguntas de sim ou não que utiliza as respostas para classificar o investigado como inocente, cúmplice, suspeito ou culpado.',
        developer: 'Miguel Sombra Almeida Arruda',
        url: 'https://sombritozz.github.io/poligrafo/'
    },
    {
        title: 'O Mentalista',
        category: 'Teste interativo de investigação',
        objective: 'Teste com 10 perguntas de sim ou não que utiliza as respostas para classificar o investigado como inocente, cúmplice, suspeito ou culpado.',
        developer: 'Miguel Fernandes Silva',
        url: 'https://miguelfernandessilva.github.io/Teste_Poligrafo/'
    },
    {
        title: 'Geek Events',
        category: 'Site de eventos',
        objective: 'Contador regressivo para a BGS 2026, com divulgação de outros eventos secundários do universo geek.',
        developer: 'Pedro Pontes Lacerda Oliveira',
        url: 'https://pedroponteslacerdadeoliveira.github.io/pedropontess/projeto-evento/src/src/index.html'
    },
    {
        title: 'Batalha da Aldeia — 10 anos',
        category: 'Site de evento',
        objective: 'Página comemorativa dos 10 anos da Batalha da Aldeia, com contador, informações sobre o evento e participantes, contato, parcerias e opção de compra de ingressos.',
        developer: 'Miguel Fernandes Silva',
        url: 'https://miguelfernandessilva.github.io/Projeto-Escolar-Contador-de-Evento/'
    },
    {
        title: 'Contador de lançamento de álbum',
        category: 'Site musical',
        objective: 'Contador regressivo para o lançamento de um álbum musical.',
        developer: 'Miguel Sombra Almeida Arruda',
        url: 'https://sombritozz.github.io/tracontador/'
    }
];

const progressSteps = document.querySelectorAll('.progress-step');
const hallTrack = document.querySelector('#hallTrack');
const hallScene = document.querySelector('#hallScene');

hallViewport.scrollLeft = 0;

// Escala
function resizeScene() {
    const scale = Math.min(
        window.innerWidth / 1642,
        window.innerHeight / 941
    );

    hallScene.style.setProperty('--scene-scale', scale);
}

window.addEventListener('resize', resizeScene);
requestAnimationFrame(resizeScene);

// Navegação
let currentStep = 0;

function updateProgress(step) {
    currentStep = Math.max(0, Math.min(step, progressSteps.length - 1));

    progressSteps.forEach((item, index) => {
        item.classList.toggle('active', index === currentStep);
    });

    hallTrack.style.transform =
        `translateX(-${currentStep * 1642}px)`;
}


// Eventos
progressSteps.forEach((step, index) => {
    step.addEventListener('click', () => updateProgress(index));
});

updateProgress(0);

console.log('Posição inicial:', hallTrack.style.transform);
console.log('Posição calculada:', getComputedStyle(hallTrack).transform);

// Popup
const modal = document.querySelector('#projectModal');
const modalTitle = document.querySelector('#modalTitle');
const modalCategory = document.querySelector('#modalCategory');
const modalObjective = document.querySelector('#modalObjective');
const modalDeveloper = document.querySelector('#modalDeveloper');
const modalVisit = document.querySelector('#modalVisit');

let lastFocusedElement = null;

// Abrir projeto
function openProject(index) {
    const project = projects[index];

    if (!project || !modal) return;

    lastFocusedElement = document.activeElement;

    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalObjective.textContent = project.objective;
    modalDeveloper.textContent = project.developer;
    modalVisit.href = project.url;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('project-modal-open');

    modal.querySelector('.project-modal-close').focus();
}

// Fechar projeto
function closeProject() {
    if (!modal || !modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('project-modal-open');

    lastFocusedElement?.focus();
}

// Eventos dos quadros
document.querySelectorAll('.project-hotspot').forEach(button => {
    button.addEventListener('click', () => {
        const index = Number(button.dataset.project);
        openProject(index);
    });
});

// Fechar pelo botão ou clicando fora
document.querySelectorAll('[data-close-modal]').forEach(element => {
    element.addEventListener('click', closeProject);
});

// Fechar com ESC
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeProject();
    }
});