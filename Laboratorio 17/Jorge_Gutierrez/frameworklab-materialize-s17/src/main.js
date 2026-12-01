import '../public/vendor/materialize.min.js';
import './styles.css';
import { talleres, filtrarTalleres } from './catalogo.js';

const contenedor = document.querySelector('#tarjetas');
const busqueda = document.querySelector('#buscar');
const filtroNivel = document.querySelector('#nivel');
const mensaje = document.querySelector('#estado-resultados');
const estadoInscripcion = document.querySelector('#estado-inscripcion');
const dialogo = document.querySelector('#dialogo-inscripcion');
const tituloDialogo = document.querySelector('#dialogo-titulo');
const contenidoDialogo = document.querySelector('#dialogo-descripcion');
const botonTema = document.querySelector('#alternar-tema');

let ultimoBoton = null;
let tallerSeleccionado = null;

function crearTarjeta(taller) {
  const columna = document.createElement('div');
  columna.className = 'col s12 m6 l4';

  const tarjeta = document.createElement('article');
  tarjeta.className = 'card taller-card';

  const contenido = document.createElement('div');
  contenido.className = 'card-content';

  const titulo = document.createElement('span');
  titulo.className = 'card-title';
  titulo.textContent = taller.titulo;

  const nivel = document.createElement('p');
  nivel.textContent = `Nivel: ${taller.nivel}`;

  const duracion = document.createElement('p');
  duracion.textContent = `Duración: ${taller.duracion}`;

  const descripcion = document.createElement('p');
  descripcion.textContent = taller.descripcion;

  const acciones = document.createElement('div');
  acciones.className = 'card-action';

  const boton = document.createElement('button');
  boton.className = 'btn waves-effect waves-light';
  boton.type = 'button';
  boton.dataset.taller = taller.id;
  boton.textContent = 'Ver detalles';

  contenido.append(titulo, nivel, duracion, descripcion);
  acciones.append(boton);
  tarjeta.append(contenido, acciones);
  columna.append(tarjeta);

  return columna;
}

function renderizarTalleres() {
  const resultados = filtrarTalleres(
    talleres,
    busqueda.value,
    filtroNivel.value
  );

  contenedor.replaceChildren();

  resultados.forEach((taller) => {
    contenedor.append(crearTarjeta(taller));
  });

  mensaje.textContent = resultados.length
    ? `Se encontraron ${resultados.length} talleres.`
    : 'No se encontraron talleres con esos criterios.';
}

busqueda.addEventListener('input', renderizarTalleres);
filtroNivel.addEventListener('change', renderizarTalleres);

contenedor.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-taller]');

  if (!boton) return;

  const taller = talleres.find(
    (item) => item.id === boton.dataset.taller
  );

  if (!taller) return;

  ultimoBoton = boton;
  tallerSeleccionado = taller;

  tituloDialogo.textContent = taller.titulo;
  contenidoDialogo.textContent =
    `${taller.descripcion} Nivel: ${taller.nivel}. Duración: ${taller.duracion}.`;

  dialogo.showModal();
});

dialogo.addEventListener('close', () => {
  if (dialogo.returnValue === 'confirmar' && tallerSeleccionado) {
    estadoInscripcion.textContent =
      `Inscripción de demostración confirmada: ${tallerSeleccionado.titulo}.`;
  }

  ultimoBoton?.focus();
  tallerSeleccionado = null;
});

botonTema.addEventListener('click', () => {
  const modoOscuro = document.documentElement.dataset.theme !== 'dark';

  document.documentElement.dataset.theme = modoOscuro ? 'dark' : 'light';
  botonTema.setAttribute('aria-pressed', String(modoOscuro));
  botonTema.textContent = modoOscuro ? 'Modo claro' : 'Modo oscuro';
});

window.M.AutoInit(document.body, { Sidenav: {} });

renderizarTalleres();
