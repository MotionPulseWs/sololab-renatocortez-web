/* =========================================================
   SoloLab · JS del sitio
   1) Menú activo según la sección visible (aprobado por el cliente).
   2) Pop-ups legales con <dialog> (aprobado por el cliente).
   3) Menú lateral (≤1280): abrir/cerrar el panel, aria, foco y scroll.
   La animación es CSS (.is-open → translateX); con
   prefers-reduced-motion la transición dura 0 s.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Menú activo según la sección visible ----------
     Marca en dorado (.on) el enlace de la sección en pantalla,
     en el menú del header y en el menú lateral. */
  var enlaces = document.querySelectorAll('.nav a[href^="#"], .menu-movil nav a[href^="#"]');
  var secciones = [];
  enlaces.forEach(function (a) {
    var s = document.querySelector(a.getAttribute('href'));
    if (s && secciones.indexOf(s) === -1) secciones.push(s);
  });
  // Orden del documento (el menú no sigue el mismo orden que la página)
  secciones.sort(function (a, b) {
    return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });

  function marcarActivo() {
    var header = document.querySelector('.hdr');
    var limite = (header ? header.offsetHeight : 0) + window.innerHeight / 3;
    var actual = secciones[0];
    secciones.forEach(function (s) {
      if (s.getBoundingClientRect().top <= limite) actual = s;
    });
    // Al llegar al final de la página, la última sección
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      actual = secciones[secciones.length - 1];
    }
    var id = '#' + actual.id;
    enlaces.forEach(function (a) {
      var activo = a.getAttribute('href') === id;
      a.classList.toggle('on', activo);
      if (activo) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', marcarActivo, { passive: true });
  window.addEventListener('resize', marcarActivo);
  if (secciones.length) marcarActivo();

  /* ---------- Pop-ups legales (<dialog> nativo) ----------
     Abre el <dialog> indicado en data-dialogo. Se cierra con la X
     (form method="dialog", sin JS), con Escape (nativo) o al tocar
     fuera del recuadro. */
  document.querySelectorAll('[data-dialogo]').forEach(function (boton) {
    var dialogo = document.getElementById(boton.getAttribute('data-dialogo'));
    if (!dialogo || typeof dialogo.showModal !== 'function') return;

    boton.addEventListener('click', function () {
      dialogo.showModal();
      dialogo.querySelector('.dialogo-body').scrollTop = 0;
    });

    dialogo.addEventListener('click', function (e) {
      if (e.target === dialogo) dialogo.close(); // clic en el fondo oscuro
    });
  });

  /* ---------- Menú lateral ---------- */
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
