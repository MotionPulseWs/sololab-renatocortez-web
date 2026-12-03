/* =========================================================
   SoloLab · Menú lateral (≤1280)
   Único JS del sitio: abrir/cerrar el panel, aria, foco y scroll.
   La animación es CSS (.is-open → translateX); con
   prefers-reduced-motion la transición dura 0 s.
   ========================================================= */
(function () {
  'use strict';

  var menu = document.getElementById('menu-movil');
  var abrir = document.querySelector('.js-menu-abrir');
  if (!menu || !abrir) return;

  var botonCerrar = menu.querySelector('.burger-cerrar');
  var DURACION = 240; // igual que la transición en CSS
  var temporizador = null;

  function abrirMenu() {
    clearTimeout(temporizador);
    menu.hidden = false;
    // Forzar un reflow para que la transición arranque desde fuera de pantalla
    void menu.offsetWidth;
    menu.classList.add('is-open');
    abrir.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sin-scroll');
    botonCerrar.focus();
  }

  function cerrarMenu(devolverFoco) {
    if (menu.hidden) return;
    menu.classList.remove('is-open');
    abrir.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sin-scroll');
    temporizador = setTimeout(function () { menu.hidden = true; }, DURACION);
    if (devolverFoco) abrir.focus();
  }

  abrir.addEventListener('click', abrirMenu);

  // X y capa oscura
  menu.querySelectorAll('.js-menu-cerrar').forEach(function (el) {
    el.addEventListener('click', function () { cerrarMenu(true); });
  });

  // Enlaces del menú y botón "Participa ahora": cerrar sin robar el foco
  menu.querySelectorAll('a').forEach(function (el) {
    el.addEventListener('click', function () { cerrarMenu(false); });
  });

  // Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) cerrarMenu(true);
  });

  // Si la ventana crece por encima de 1280 con el menú abierto, cerrarlo
  window.matchMedia('(min-width: 1281px)').addEventListener('change', function (e) {
    if (e.matches) cerrarMenu(false);
  });
})();
