/* =========================================================
   componentes.js  ·  Lógica propia de la página Componentes
   El carrito, el filtro por categoría y la búsqueda viven en
   Recursos/JS/inicio.js (compartido). Aquí solo va lo exclusivo.
========================================================= */
document.addEventListener("DOMContentLoaded", function () {

    const contenedor = document.getElementById("grid-componentes");
    const productos = Array.from(contenedor.querySelectorAll(":scope > .producto"));
    const selectOrden = document.getElementById("ordenarPrecio");
    const mensajeSinResultados = document.getElementById("mensajeSinResultados");

    /* ---------- S09: entrada escalonada de las tarjetas ---------- */
    productos.forEach(function (producto, i) {
        producto.style.animationDelay = (i * 0.07) + "s";
    });

    /* ---------- Ordenar por precio ---------- */
    function obtenerPrecio(producto) {
        const texto = producto.querySelector(".producto-pie strong").textContent;
        return parseFloat(texto.replace("S/", "").replace(/,/g, "").trim());
    }

    function aplicarOrden() {
        const valor = selectOrden.value;
        const lista = productos.slice();

        lista.sort(function (a, b) {
            if (valor === "menor") return obtenerPrecio(a) - obtenerPrecio(b);
            if (valor === "mayor") return obtenerPrecio(b) - obtenerPrecio(a);
            return Number(a.dataset.orden) - Number(b.dataset.orden);
        });

        lista.forEach(function (producto) {
            contenedor.insertBefore(producto, mensajeSinResultados);
        });
    }

    selectOrden.addEventListener("change", aplicarOrden);

    /* ---------- Menú móvil (clase "hidden" de Tailwind) ---------- */
    const btnMenu = document.getElementById("btnMenuTw");
    const menuMovil = document.getElementById("menuMovilTw");

    btnMenu.addEventListener("click", function () {
        const abierto = menuMovil.classList.toggle("hidden") === false;
        menuMovil.classList.toggle("flex", abierto);
        btnMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
});
