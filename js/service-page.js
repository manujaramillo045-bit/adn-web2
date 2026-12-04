const servicioActual = window.adnServicios.find(servicio =>
    servicio.slug === document.body.dataset.servicio
);

if (!servicioActual) {
    throw new Error(`No se encontró el servicio "${document.body.dataset.servicio}".`);
}

const detalle = document.getElementById("servicio-detalle");
const galeria = document.getElementById("galeria-servicio");
const imagenes = [
    { src: "../img/consultorio3.jpeg", alt: "Entrada y sala de espera de ADN" },
    { src: "../img/consultorio.jpeg", alt: "Consultorio de ADN" },
    { src: "../img/sala-organizada.jpeg", alt: "Sala de espera de ADN" }
];

detalle.textContent = servicioActual.detalle;
galeria.innerHTML = imagenes.map(imagen => `
    <img src="${imagen.src}" alt="${imagen.alt}" loading="lazy">
`).join("");
