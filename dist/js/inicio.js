let indice = 0;
const carrusel = document.querySelector(".carrusel-contenedor");
const total = carrusel.children.length;

setInterval(() => {
indice = (indice + 1) % total; // avanza y reinicia
carrusel.style.transform = `translateX(-${indice * 100}%)`;
}, 5000); // cada 5 segundos
