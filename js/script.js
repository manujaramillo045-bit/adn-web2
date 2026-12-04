function pintarServicios(lista, idContenedor) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;

    contenedor.innerHTML = lista
        .map(servicio => `
            <div class="col-12 col-sm-6 col-lg-4">
                <a class="servicio-card servicio-link" href="servicios/${servicio.slug}.html">
                    <span class="servicio-icono"><i class="bi ${servicio.icono}" aria-hidden="true"></i></span>
                    <span class="servicio-card-content">
                        <strong>${servicio.nombre}</strong>
                        <span class="servicio-resumen">${servicio.descripcion}</span>
                        <span class="servicio-ver-mas">Ver detalles <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
                    </span>
                </a>
            </div>`)
        .join("");
}

pintarServicios(window.adnServicios.filter(servicio => servicio.categoria === "convencional"), "lista-convencionales");
pintarServicios(window.adnServicios.filter(servicio => servicio.categoria === "doppler"), "lista-doppler");

const imagenesBanner = {
    "banner-1": [
        { src: "img/banner/banner-1/consultorio3.jpeg", alt: "Entrada y sala de espera de ADN" },
        { src: "img/banner/banner-1/recepcion.jpeg", alt: "Área de recepción de ADN" },
        { src: "img/banner/banner-1/sala-organizada.jpeg", alt: "Sala de espera del centro ADN" },
        { src: "img/banner/banner-1/escritorio.jpeg", alt: "Espacio de recepción de ADN" }
    ],
    "banner-2": [
        { src: "img/banner/banner-2/consultorio.jpeg", alt: "Consultorio de ecografía de ADN" },
        { src: "img/banner/banner-2/muestra.jpeg", alt: "Atención ecográfica en el consultorio" },
        { src: "img/banner/banner-2/resultado.jpeg", alt: "Equipo de ecografía de ADN en funcionamiento" }
    ]
};

function iniciarGaleriaBanner(contenedor, imagenes) {
    const diapositivas = contenedor.querySelectorAll(".hero-gallery-slide");
    if (imagenes.length < 2 || diapositivas.length !== 2) {
        throw new Error(`La galería "${contenedor.dataset.bannerGallery}" no tiene una configuración válida.`);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let diapositivaActiva = diapositivas[0];
    let diapositivaSiguiente = diapositivas[1];
    let indiceActual = 0;
    let intervalo = null;
    let cambioPendiente = false;

    function cambiarImagen() {
        if (cambioPendiente) return;

        cambioPendiente = true;
        const indiceSiguiente = (indiceActual + 1) % imagenes.length;
        const imagenSiguiente = imagenes[indiceSiguiente];
        const precarga = new Image();

        precarga.onload = function () {
            diapositivaSiguiente.src = imagenSiguiente.src;
            diapositivaSiguiente.alt = imagenSiguiente.alt;
            diapositivaSiguiente.removeAttribute("aria-hidden");
            diapositivaSiguiente.classList.add("is-active");
            diapositivaActiva.classList.remove("is-active");
            diapositivaActiva.alt = "";
            diapositivaActiva.setAttribute("aria-hidden", "true");

            const anterior = diapositivaActiva;
            diapositivaActiva = diapositivaSiguiente;
            diapositivaSiguiente = anterior;
            indiceActual = indiceSiguiente;
            cambioPendiente = false;
        };

        precarga.onerror = function () {
            console.error(`No se pudo cargar la imagen de banner: ${imagenSiguiente.src}`);
            cambioPendiente = false;
        };

        precarga.src = imagenSiguiente.src;
    }

    function detener() {
        if (intervalo !== null) {
            window.clearInterval(intervalo);
            intervalo = null;
        }
    }

    function iniciar() {
        if (
            intervalo === null &&
            !document.hidden &&
            !contenedor.matches(":hover") &&
            !contenedor.contains(document.activeElement)
        ) {
            intervalo = window.setInterval(cambiarImagen, 3000);
        }
    }

    contenedor.addEventListener("mouseenter", detener);
    contenedor.addEventListener("mouseleave", iniciar);
    contenedor.addEventListener("focusin", detener);
    contenedor.addEventListener("focusout", iniciar);
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) detener();
        else iniciar();
    });

    iniciar();
}

document.querySelectorAll("[data-banner-gallery]").forEach(contenedor => {
    const nombre = contenedor.dataset.bannerGallery;
    const imagenes = imagenesBanner[nombre];
    if (!imagenes) throw new Error(`No hay imágenes configuradas para "${nombre}".`);
    iniciarGaleriaBanner(contenedor, imagenes);
});
