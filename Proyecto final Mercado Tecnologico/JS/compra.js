/* ========================================================
   PASARELA DE COMPRA (compra.html): Pago → Entrega → Confirmación
   Es una simulación: no se cobra nada y los datos de la tarjeta
   no se envían ni se guardan (solo los últimos 4 dígitos).
   Usa el arreglo "carrito" y las funciones de inicio.js.
   ======================================================== */
document.addEventListener("DOMContentLoaded", function () {
    const $ = id => document.getElementById(id);
    const soles = n => "S/ " + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const totalDe = productos => productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

    // Pedido ya pagado al que le falta la dirección. Se guarda para no perderlo
    // si el cliente recarga o cierra la página antes de completar la entrega.
    let pedido = JSON.parse(localStorage.getItem("pedidoPendiente"));
    let procesando = false;
    let confirmado = false;

    /* ---------- Mostrar cada paso ---------- */
    const ORDEN = ["pago", "entrega", "confirmacion"];

    function mostrarPaso(paso, moverFoco) {
        ["vacio", ...ORDEN].forEach(p => { $("paso-" + p).hidden = p !== paso; });

        const actual = ORDEN.indexOf(paso);
        $("pasos").hidden = paso === "vacio";
        document.querySelectorAll("#pasos li").forEach((li, i) => {
            const hecho = i < actual || paso === "confirmacion";
            li.classList.toggle("hecho", hecho);
            li.classList.toggle("actual", i === actual);
            li.querySelector("span").innerHTML = hecho ? '<i class="fa-solid fa-check"></i>' : i + 1;
            if (i === actual) li.setAttribute("aria-current", "step");
            else li.removeAttribute("aria-current");
        });

        const conResumen = paso === "pago" || paso === "entrega";
        $("resumen").hidden = !conResumen;
        $("columnas").classList.toggle("sin-resumen", !conResumen);

        if (moverFoco) {
            window.scrollTo(0, 0);
            $("paso-" + paso).querySelector("h2").focus({ preventScroll: true });
        }
    }

    function pintarProductos(lista, productos) {
        lista.innerHTML = productos.map(p => `
            <li>
                ${imagenProducto(p)}
                <span>${escaparHTML(p.nombre)}<small>Cantidad: ${p.cantidad}</small></span>
                <strong>${soles(p.precio * p.cantidad)}</strong>
            </li>`).join("");
    }

    function actualizarPagina() {
        if (procesando || confirmado) return;

        const productos = pedido ? pedido.productos : carrito;
        const total = totalDe(productos);
        pintarProductos($("resumen-lista"), productos);
        $("resumen-subtotal").textContent = soles(total);
        $("resumen-total").textContent = soles(total);
        $("resumen-etiqueta").textContent = pedido ? "Total pagado" : "Total a pagar";
        $("btn-pagar").innerHTML = `<i class="fa-solid fa-lock"></i> Pagar ${soles(total)}`;

        if (pedido) $("aviso-pagado").textContent = `Pago aprobado con ${pedido.metodo}. Pedido ${pedido.numero}.`;
        mostrarPaso(pedido ? "entrega" : carrito.length ? "pago" : "vacio");
    }

    // inicio.js avisa cada vez que el carrito cambia
    document.addEventListener("carrito-actualizado", actualizarPagina);

    /* ---------- Validación ---------- */
    // Cada regla devuelve el mensaje de error, o "" si el dato es correcto
    const patron = (regex, mensaje) => valor => regex.test(valor) ? "" : mensaje;
    const minimo = (n, mensaje) => valor => valor.length >= n ? "" : mensaje;

    function validarVencimiento(valor) {
        const partes = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(valor);
        if (!partes) return "Usa el formato MM/AA, por ejemplo 08/29.";
        // La tarjeta vale hasta el último día de su mes
        const mesSiguiente = new Date(2000 + Number(partes[2]), Number(partes[1]), 1);
        return mesSiguiente > new Date() ? "" : "Esta tarjeta ya venció.";
    }

    const REGLAS_TARJETA = {
        "pago-tarjeta": patron(/^(\d{4} ){3}\d{4}$/, "El número debe tener 16 dígitos."),
        "pago-nombre": minimo(3, "Ingresa el nombre del titular."),
        "pago-vencimiento": validarVencimiento,
        "pago-cvv": patron(/^\d{3}$/, "El CVV tiene 3 dígitos.")
    };
    const REGLAS_YAPE = {
        "yape-celular": patron(/^9\d{8}$/, "El celular tiene 9 dígitos y empieza con 9."),
        "yape-codigo": patron(/^\d{6}$/, "El código tiene 6 dígitos.")
    };
    const REGLAS_ENTREGA = {
        "entrega-nombre": minimo(3, "Ingresa quién recibirá el pedido."),
        "entrega-dni": patron(/^\d{8}$/, "El DNI tiene 8 dígitos."),
        "entrega-celular": patron(/^9\d{8}$/, "El celular tiene 9 dígitos y empieza con 9."),
        "entrega-correo": patron(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Ingresa un correo válido."),
        "entrega-departamento": minimo(1, "Elige un departamento."),
        "entrega-distrito": minimo(2, "Ingresa tu provincia y distrito."),
        "entrega-direccion": minimo(5, "Ingresa la calle y el número."),
        "entrega-fecha": valor => valor >= $("entrega-fecha").min && valor <= $("entrega-fecha").max
            ? "" : "Elige una fecha dentro de los próximos 30 días."
    };

    // Muestra u oculta el error debajo del campo
    function marcarError(campo, mensaje) {
        let texto = campo.parentElement.querySelector(".campo-error");
        if (!texto) {
            texto = document.createElement("p");
            texto.className = "campo-error";
            texto.id = campo.id + "-error";
            campo.parentElement.appendChild(texto);
            campo.setAttribute("aria-describedby", texto.id);
        }
        texto.textContent = mensaje;
        campo.setAttribute("aria-invalid", mensaje ? "true" : "false");
    }

    function validar(reglas) {
        let primero = null;
        Object.keys(reglas).forEach(id => {
            const campo = $(id);
            const mensaje = reglas[id](campo.value.trim());
            marcarError(campo, mensaje);
            if (mensaje && !primero) primero = campo;
        });
        if (primero) primero.focus();
        return !primero;
    }

    // Al corregir un campo marcado, se quita su error
    document.querySelectorAll(".compra form").forEach(form => {
        form.addEventListener("input", e => {
            if (e.target.getAttribute("aria-invalid") === "true") marcarError(e.target, "");
        });
    });

    /* ---------- Paso 1: pago ---------- */
    const metodoElegido = () => document.querySelector('input[name="metodo"]:checked').value;

    function alternarMetodo() {
        $("campos-tarjeta").hidden = metodoElegido() !== "tarjeta";
        $("campos-yape").hidden = metodoElegido() !== "yape";
    }
    document.querySelectorAll('input[name="metodo"]').forEach(r => r.addEventListener("change", alternarMetodo));

    // Campos que solo aceptan números
    ["pago-cvv", "yape-celular", "yape-codigo", "entrega-dni", "entrega-celular"].forEach(id => {
        $(id).addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, ""); });
    });

    // Vista previa: escribe en la tarjeta lo que se va llenando
    $("pago-tarjeta").addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
        const digitos = this.value.replace(/ /g, "").padEnd(16, "•");
        $("previa-numero").textContent = digitos.match(/.{4}/g).join(" ");
    });
    $("pago-nombre").addEventListener("input", function () {
        $("previa-nombre").textContent = this.value.trim().toUpperCase() || "NOMBRE DEL TITULAR";
    });
    $("pago-vencimiento").addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
        $("previa-vencimiento").textContent = this.value || "MM/AA";
    });

    $("form-pago").addEventListener("submit", function (e) {
        e.preventDefault();
        const conTarjeta = metodoElegido() === "tarjeta";
        if (procesando || !validar(conTarjeta ? REGLAS_TARJETA : REGLAS_YAPE)) return;

        const nuevoPedido = {
            numero: "TS-" + Date.now().toString().slice(-8),
            productos: carrito.map(p => ({ ...p })),
            metodo: conTarjeta ? "tarjeta terminada en " + $("pago-tarjeta").value.slice(-4) : "Yape"
        };

        procesando = true;
        $("btn-pagar").disabled = true;
        $("btn-pagar").innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando pago…';

        // Simula la respuesta del banco
        setTimeout(function () {
            pedido = nuevoPedido;
            localStorage.setItem("pedidoPendiente", JSON.stringify(pedido));
            $("entrega-nombre").value = conTarjeta ? $("pago-nombre").value.trim() : "";
            $("entrega-celular").value = conTarjeta ? "" : $("yape-celular").value;
            $("form-pago").reset();
            vaciarCarrito();

            procesando = false;
            $("btn-pagar").disabled = false;
            actualizarPagina();
            mostrarPaso("entrega", true);
        }, 1500);
    });

    /* ---------- Paso 2: entrega ---------- */
    // Fecha local en formato AAAA-MM-DD, contando los días desde hoy
    function fechaEnDias(dias) {
        const f = new Date();
        f.setDate(f.getDate() + dias);
        return [f.getFullYear(), String(f.getMonth() + 1).padStart(2, "0"), String(f.getDate()).padStart(2, "0")].join("-");
    }
    $("entrega-fecha").min = fechaEnDias(1);
    $("entrega-fecha").max = fechaEnDias(30);
    $("entrega-fecha").value = fechaEnDias(2);

    $("form-entrega").addEventListener("submit", function (e) {
        e.preventDefault();
        if (!pedido || !validar(REGLAS_ENTREGA)) return;

        const valor = id => $(id).value.trim();
        const fecha = new Date(valor("entrega-fecha") + "T00:00").toLocaleDateString("es-PE",
            { weekday: "long", day: "numeric", month: "long" });
        const referencia = valor("entrega-referencia");

        $("conf-numero").textContent = pedido.numero;
        $("conf-pago").textContent = pedido.metodo.charAt(0).toUpperCase() + pedido.metodo.slice(1);
        $("conf-recibe").textContent = `${valor("entrega-nombre")} (DNI ${valor("entrega-dni")})`;
        $("conf-contacto").textContent = `${valor("entrega-celular")}, ${valor("entrega-correo")}`;
        $("conf-fecha").textContent = `${fecha}, ${valor("entrega-horario")}`;
        $("conf-direccion").textContent =
            `${valor("entrega-direccion")}, ${valor("entrega-distrito")}, ${valor("entrega-departamento")}` +
            (referencia ? `. Referencia: ${referencia}` : "");
        pintarProductos($("conf-lista"), pedido.productos);
        $("conf-total").textContent = soles(totalDe(pedido.productos));

        confirmado = true;
        pedido = null;
        localStorage.removeItem("pedidoPendiente");
        renderizarCarrito(); // quita del carrito el aviso de entrega pendiente
        mostrarPaso("confirmacion", true);
    });

    $("btn-imprimir").addEventListener("click", () => window.print());

    // El navegador puede recordar el método elegido al recargar
    alternarMetodo();
    actualizarPagina();
});
