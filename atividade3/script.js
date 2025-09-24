const canvas = document.getElementById('canvasDesenho');
const contexto = canvas.getContext('2d');
let estaDesenhando = false;

canvas.addEventListener('mousedown', (evento) => {
    estaDesenhando = true;
    const retanguloCanvas = canvas.getBoundingClientRect();
    const x = evento.clientX - retanguloCanvas.left;
    const y = evento.clientY - retanguloCanvas.top;
    contexto.beginPath();
    contexto.moveTo(x, y);
});

canvas.addEventListener('mousemove', (evento) => {
    if (estaDesenhando) {
        const retanguloCanvas = canvas.getBoundingClientRect();
        const x = evento.clientX - retanguloCanvas.left;
        const y = evento.clientY - retanguloCanvas.top;
        contexto.lineTo(x, y);
        contexto.stroke();
    }
});

canvas.addEventListener('mouseup', () => {
    estaDesenhando = false;
});

canvas.addEventListener('mouseout', () => {
    estaDesenhando = false;
});