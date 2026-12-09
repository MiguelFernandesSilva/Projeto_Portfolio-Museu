'use strict'

const progressSteps = document.querySelectorAll('.progress-step');
const corridorTrack = document.querySelector('#corridor-track');

let currentStep = 0;

// Navegação
function updateProgress(step) {
    currentStep = Math.max(0, Math.min(step, progressSteps.length - 1));

    progressSteps.forEach((item, index) => {
        item.classList.toggle('active', index === currentStep);
    });

    const position = Math.max(0, currentStep - 1);
    corridorTrack.style.transform = `translateX(-${position * 100}vw)`;
}

// Eventos
progressSteps.forEach((step, index) => {
    step.addEventListener('click', () => updateProgress(index));
});

updateProgress(0);