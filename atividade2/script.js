const canvas = document.getElementById('canvasRGB');
const contexto = canvas.getContext('2d');
const seletorVermelho = document.getElementById('vermelho');
const seletorVerde = document.getElementById('verde');
const seletorAzul = document.getElementById('azul');

function desenharRetangulo() {
    const valorVermelho = seletorVermelho.value;
    const valorVerde = seletorVerde.value;
    const valorAzul = seletorAzul.value;
    const cor = `rgb(${valorVermelho}, ${valorVerde}, ${valorAzul})`;

    contexto.clearRect(0, 0, canvas.width, canvas.height);
    contexto.fillStyle = cor;
    contexto.fillRect(50, 50, canvas.width - 100, canvas.height - 100);
}

seletorVermelho.addEventListener('input', desenharRetangulo);
seletorVerde.addEventListener('input', desenharRetangulo);
seletorAzul.addEventListener('input', desenharRetangulo);

desenharRetangulo();