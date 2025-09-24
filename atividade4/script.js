document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvasDesenho');
    
    if (canvas.getContext) {
        const contexto = canvas.getContext('2d');
        let estaDesenhando = false;

        const inputCorPincel = document.getElementById('corPincel');
        const inputTamanhoPincel = document.getElementById('tamanhoPincel');
        const botaoLimpar = document.getElementById('botaoLimpar');

        contexto.lineWidth = inputTamanhoPincel.value;
        contexto.strokeStyle = inputCorPincel.value;
        contexto.lineCap = 'round';

        inputCorPincel.addEventListener('change', (evento) => {
            contexto.strokeStyle = evento.target.value;
        });

        inputTamanhoPincel.addEventListener('input', (evento) => {
            contexto.lineWidth = evento.target.value;
        });

        botaoLimpar.addEventListener('click', () => {
            contexto.clearRect(0, 0, canvas.width, canvas.height);
        });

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

    } else {
        const containerCanvas = document.querySelector('canvas').parentElement;
        const mensagemAlternativa = document.createElement('p');
        mensagemAlternativa.textContent = 'Seu navegador não suporta a funcionalidade de desenho.';
        containerCanvas.insertBefore(mensagemAlternativa, canvas);
        canvas.style.display = 'none';
    }
});