// Background Interativo

const viewport = document.querySelector('#viewport');
const museum = document.querySelector('#museum');

let targetX = 0;
let targetY = 0;
let ctX = 0;
let ctY = 0;

const speed = .05;

viewport.addEventListener('mousemove', (event) => {
    const cursorX = event.clientX / window.innerWidth;
    const cursorY = event.clientY / window.innerHeight;

    const maxX = museum.offsetWidth - window.innerWidth;
    const maxY = museum.offsetHeight - window.innerHeight;

    targetX = -cursorX * maxX;
    targetY = -cursorY * maxY;

    if (viewport.classList.contains('disabled')) return;
})

const animate = () => {
    ctX += (targetX - ctX) * speed;
    ctY += (targetY - ctY) * speed;

    museum.style.transform = `translate(${ctX}px, ${ctY}px)`;

    requestAnimationFrame(animate);
}

animate();

/* Animação de entrada */
const enterBtn = document.querySelector('#enterBtn');
const pov = document.querySelector('#camera');

enterBtn.addEventListener('click', (event) => {
    const x = event.clientX;
    const y = event.clientY;

    pov.style.transformOrigin = `${x}px ${y}px`;
    pov.classList.add('transitioning');

    viewport.classList.add('escurecer');
    
    enterBtn.disabled = true;
    viewport.classList.add('disabled');

})

pov.addEventListener('animationend', () => {
    window.location.href = 'src/pages/hallway.html';
})

/* Debug do carregamento */
window.addEventListener('pageshow', () => {
    viewport.classList.remove('escurecer');
    viewport.classList.remove('disabled');
    pov.classList.remove('transitioning');

    pov.style.transform = '';
    pov.style.transformOrigin = '';

    enterBtn.disabled = false;
});

/* Pop-up do grupo */
const infoBtn = document.querySelector('#infoBtn');
const infoModal = document.querySelector('#infoModal');
const closeInfo = document.querySelector('#closeInfo');

infoBtn.addEventListener('click', () => infoModal.showModal());
closeInfo.addEventListener('click', () => infoModal.close());

infoModal.addEventListener('click', (event) => {
    if (event.target === infoModal) infoModal.close();
});