
'use strict'

const progressSteps = document.querySelectorAll('.progress-step');
const hallTrack = document.querySelector('#hallTrack');
const hallScene = document.querySelector('#hallScene');

// Escala
function resizeScene() {
    const scale = Math.min(
        window.innerWidth / 1642,
        window.innerHeight / 941
    );

    hallScene.style.setProperty('--scene-scale', scale);
}

window.addEventListener('resize', resizeScene);
resizeScene();

// Navegação
let currentStep = 0;

function updateProgress(step) {
    currentStep = Math.max(0, Math.min(step, progressSteps.length - 1));

    progressSteps.forEach((item, index) => {
        item.classList.toggle('active', index === currentStep);
    });

    hallTrack.style.transform = `translateX(-${currentStep * 1642}px)`;
}

// Eventos
progressSteps.forEach((step, index) => {
    step.addEventListener('click', () => updateProgress(index));
});

updateProgress(0);