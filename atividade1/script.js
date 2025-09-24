const canvas = document.getElementById('clickCanvas');
const ctx = canvas.getContext('2d');
const clickButton = document.getElementById('clickButton');
let clickCount = 0;
let clickerActive = false;

ctx.font = '16px Arial';
ctx.fillText('Clique no botão para iniciar.', 10, 30);

clickButton.addEventListener('click', () => {
    clickerActive = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillText('Contador de cliques ativado. Clique no canvas.', 10, 30);
});

canvas.addEventListener('click', (event) => {
    if (clickerActive) {
        clickCount++;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillText(`Você clicou ${clickCount} vezes.`, x, y);
    }
});