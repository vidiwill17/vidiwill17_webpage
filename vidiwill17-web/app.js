/* =====================================================================
   app.js · El motor de la página. NO necesitas editar este archivo.
   - Carga las pestañas listadas en pestanas/lista.js
   - Dibuja el menú superior y cambia de pestaña (también con #hash)
   - Sistema de XP/niveles, avisos, visor de imágenes y personaje
   ===================================================================== */
(function () {
  "use strict";

  var D = window.DATOS || {};
  var pestanas = [];            // pestañas registradas
  var activa = null;

  /* ---------- Utilidades ---------- */
  function h(tag, props) {
    var e = document.createElement(tag);
    var p = props || {};
    Object.keys(p).forEach(function (k) {
      var v = p[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k === "html") e.innerHTML = v;      // solo para contenido propio, nunca de visitantes
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(e, k); }); return; }
    e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  var store = {
    get: function (k, def) {
      try { var v = localStorage.getItem("vw17_" + k); return v === null ? def : JSON.parse(v); }
      catch (e) { return def; }
    },
    set: function (k, v) { try { localStorage.setItem("vw17_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Avisos (toasts) ---------- */
  function toast(msg) {
    var cont = document.getElementById("toasts");
    var t = h("div", { class: "toast", text: msg });
    cont.append(t);
    setTimeout(function () { t.classList.add("sale"); }, 2600);
    setTimeout(function () { t.remove(); }, 3100);
  }

  /* ---------- XP y niveles ---------- */
  var XP_NIVEL = 100;
  var xp = store.get("xp", 0);
  function nivelDe(v) { return Math.floor(v / XP_NIVEL) + 1; }
  function pintarXP() {
    document.getElementById("xpNivel").textContent = "NIV " + nivelDe(xp);
    document.getElementById("xpRelleno").style.width = (xp % XP_NIVEL) + "%";
    document.getElementById("xpNum").textContent = xp + " XP";
  }
  function ganarXP(n, motivo) {
    if (!n || n < 1) return;
    var antes = nivelDe(xp);
    xp += Math.round(n);
    store.set("xp", xp);
    pintarXP();
    toast("+" + Math.round(n) + " XP · " + motivo);
    if (nivelDe(xp) > antes) setTimeout(function () { toast("🎉 ¡Subiste al nivel " + nivelDe(xp) + "!"); }, 700);
  }
  function ganarUnaVez(clave, n, motivo) {
    var hechos = store.get("hechos", {});
    if (hechos[clave]) return false;
    hechos[clave] = 1;
    store.set("hechos", hechos);
    ganarXP(n, motivo);
    return true;
  }

  /* ---------- Visor de imágenes ---------- */
  var visor, vImg, vTit, vDesc, vEti, visorLista = [], visorIdx = 0;
  function crearVisor() {
    vImg = h("img", { alt: "" });
    vTit = h("h3"); vDesc = h("p"); vEti = h("span", { class: "chip" });
    var cerrar = h("button", { class: "visor-btn visor-x", type: "button", "aria-label": "Cerrar", text: "✕", onclick: cerrarVisor });
    var ant = h("button", { class: "visor-btn visor-ant", type: "button", "aria-label": "Anterior", text: "‹", onclick: function () { moverVisor(-1); } });
    var sig = h("button", { class: "visor-btn visor-sig", type: "button", "aria-label": "Siguiente", text: "›", onclick: function () { moverVisor(1); } });
    visor = h("dialog", { id: "visor", "aria-label": "Visor de imagen" },
      h("div", { class: "visor-caja" }, vImg, cerrar, ant, sig,
        h("div", { class: "visor-info" }, vEti, vTit, vDesc)));
    visor.addEventListener("click", function (e) { if (e.target === visor) cerrarVisor(); });
    document.addEventListener("keydown", function (e) {
      if (!visor.open) return;
      if (e.key === "ArrowLeft") moverVisor(-1);
      if (e.key === "ArrowRight") moverVisor(1);
    });
    document.body.append(visor);
  }
  function mostrarEnVisor() {
    var it = visorLista[visorIdx];
    vImg.src = it.archivo; vImg.alt = it.titulo;
    vTit.textContent = it.titulo; vDesc.textContent = it.descripcion || "";
    vEti.textContent = it.etiqueta || ""; vEti.style.display = it.etiqueta ? "" : "none";
    ganarUnaVez("img:" + it.archivo, 5, "Viste una imagen");
  }
  function abrirVisor(lista, i) {
    visorLista = lista; visorIdx = i; mostrarEnVisor();
    if (visor.showModal) { if (!visor.open) visor.showModal(); } else visor.setAttribute("open", "");
  }
  function moverVisor(d) {
    visorIdx = (visorIdx + d + visorLista.length) % visorLista.length;
    mostrarEnVisor();
  }
  function cerrarVisor() { if (visor.close) visor.close(); else visor.removeAttribute("open"); }

  /* ---------- Personaje que mira al mouse / dedo ---------- */
  /* ---------- Personaje: solo los ojos se mueven (miran al cursor) y parpadea ---------- */
  function crearAvatar(contenedor) {
    var P = window.PERSONAJE;
    var src = (D.streamer && D.streamer.avatar) || "";
    var caja = h("div", { class: "avatar-giro" });
    contenedor.append(h("div", { class: "avatar-flota" }, caja));
    var nombre = (D.streamer && D.streamer.nombre) || "Vidiwill17";

    function imagenEstatica(ruta) {
      caja.append(h("img", { src: ruta, alt: "Personaje de " + nombre, class: "avatar-lienzo" }));
    }
    if (src) { imagenEstatica(src); return; }          // imagen propia fija
    if (!P) { return; }

    var imgs = {}, pendientes = 0, fallo = false;
    function cargar(clave, archivo) {
      pendientes++;
      var im = new Image();
      im.onload = function () { if (--pendientes === 0) iniciar(); };
      im.onerror = function () { fallo = true; if (--pendientes === 0) iniciar(); };
      im.src = P.carpeta + archivo; imgs[clave] = im;
    }
    cargar("base", P.base);
    P.ojos.forEach(function (o) { cargar(o.nombre + "i", o.iris.src); cargar(o.nombre + "m", o.mascara.src); cargar(o.nombre + "p", o.parpado); });

    function iniciar() {
      if (fallo) { imagenEstatica(P.carpeta + P.original); return; }
      var lienzo = h("canvas", { class: "avatar-lienzo", width: P.ancho, height: P.alto, role: "img",
        "aria-label": "Personaje de " + nombre + ", sus ojos siguen el cursor" });
      caja.append(lienzo);
      var ctx = lienzo.getContext("2d");
      ctx.drawImage(imgs.base, 0, 0);

      var ojos = P.ojos.map(function (o) {
        var oc = document.createElement("canvas"); oc.width = o.mascara.w; oc.height = o.mascara.h;
        var lc = document.createElement("canvas"); lc.width = o.mascara.w; lc.height = o.mascara.h;
        return { d: o, oc: oc, g: oc.getContext("2d"), lc: lc, lg: lc.getContext("2d"),
          iris: imgs[o.nombre + "i"], masc: imgs[o.nombre + "m"], par: imgs[o.nombre + "p"] };
      });
      var centroX = 0, centroY = 0;
      P.ojos.forEach(function (o) { centroX += o.iris.x + o.iris.w / 2; centroY += o.iris.y + o.iris.h / 2; });
      centroX /= P.ojos.length; centroY /= P.ojos.length;

      var MAX_X = 10, MAX_Y = 5;                       // desplazamiento máximo del iris (px de la imagen)
      var obj = { x: 0, y: 0 }, act = { x: 0, y: 0 }, pintado = { x: 99, y: 99, c: -1 };
      var ultimoMov = 0, proxMirada = 0, proxParpadeo = performance.now() + 2500 + Math.random() * 2500;
      var parp = null;                                  // { t0, dur }

      function pintarOjo(e, dx, dy, c) {
        var d = e.d, m = d.mascara, g = e.g, lg = e.lg;
        g.globalCompositeOperation = "source-over";
        g.clearRect(0, 0, m.w, m.h);
        g.drawImage(e.iris, d.iris.x - m.x + dx, d.iris.y - m.y + dy);
        g.globalCompositeOperation = "destination-in";
        g.drawImage(e.masc, 0, 0);
        ctx.drawImage(imgs.base, m.x, m.y, m.w, m.h, m.x, m.y, m.w, m.h);
        ctx.drawImage(e.oc, m.x, m.y);
        if (c > 0.01) {                                   // párpado: piel + línea de pestañas
          var n = d.alto.length, i, x, y, extra = 1.5;
          lg.globalCompositeOperation = "source-over";
          lg.clearRect(0, 0, m.w, m.h);
          var gr = lg.createLinearGradient(0, 0, 0, m.h);
          gr.addColorStop(0, "rgb(" + Math.round(d.piel[0] * 0.97) + "," + Math.round(d.piel[1] * 0.95) + "," + Math.round(d.piel[2] * 0.94) + ")");
          gr.addColorStop(1, "rgb(" + d.piel.join(",") + ")");
          lg.beginPath();
          for (i = 0; i < n; i++) { x = i * d.paso; y = d.alto[i] - 6; if (i) lg.lineTo(x, y); else lg.moveTo(x, y); }
          for (i = n - 1; i >= 0; i--) { x = i * d.paso; y = d.alto[i] + (d.bajo[i] + extra - d.alto[i]) * c; lg.lineTo(x, y); }
          lg.closePath(); lg.fillStyle = gr; lg.fill();
          lg.beginPath();
          for (i = 0; i < n; i++) { x = i * d.paso; y = d.alto[i] + (d.bajo[i] + extra - d.alto[i]) * c; if (i) lg.lineTo(x, y); else lg.moveTo(x, y); }
          lg.strokeStyle = "#2b1812"; lg.lineWidth = 2.4 + c * 1.8; lg.lineCap = "round"; lg.lineJoin = "round"; lg.stroke();
          lg.globalCompositeOperation = "destination-in";
          lg.drawImage(e.par, 0, 0);
          ctx.drawImage(e.lc, m.x, m.y);
        }
      }

      function mirar(px, py) {
        var r = lienzo.getBoundingClientRect();
        if (!r.width) return;
        var ex = r.left + (centroX / P.ancho) * r.width, ey = r.top + (centroY / P.alto) * r.height;
        var gx = (px - ex) / (Math.min(window.innerWidth, 1000) * 0.35);
        var gy = (py - ey) / (window.innerHeight * 0.35);
        obj.x = Math.max(-1, Math.min(1, gx)); obj.y = Math.max(-1, Math.min(1, gy));
        ultimoMov = performance.now();
      }
      function onMove(e) { if (!lienzo.isConnected) { quitar(); return; } mirar(e.clientX, e.clientY); }
      function onSalir() { obj.x = 0; obj.y = 0; }
      function quitar() {
        window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onMove);
        document.removeEventListener("mouseleave", onSalir);
      }
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onMove, { passive: true });
      document.addEventListener("mouseleave", onSalir);

      function suave(t) { return t * t * (3 - 2 * t); }
      var antes = performance.now();
      function bucle(ahora) {
        if (!lienzo.isConnected) { quitar(); return; }
        requestAnimationFrame(bucle);
        if (document.hidden) { antes = ahora; return; }
        var dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;

        // miradas sueltas cuando el cursor lleva rato quieto (se ve más natural)
        if (ahora - ultimoMov > 3500 && ahora > proxMirada) {
          obj.x = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 0.7;
          obj.y = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 0.4;
          proxMirada = ahora + 1500 + Math.random() * 2500;
        }
        var k = Math.min(1, dt * 16);
        act.x += (obj.x - act.x) * k; act.y += (obj.y - act.y) * k;

        // parpadeo
        var c = 0;
        if (!parp && ahora > proxParpadeo) {
          parp = { t0: ahora, dur: 200 };
          proxParpadeo = ahora + 2800 + Math.random() * 3700;
          if (Math.random() < 0.18) setTimeout(function () { if (!parp) parp = { t0: performance.now(), dur: 200 }; }, 330);
        }
        if (parp) {
          var t = (ahora - parp.t0) / parp.dur;
          if (t >= 1) { parp = null; c = 0; }
          else c = suave(t < 0.4 ? t / 0.4 : t < 0.5 ? 1 : 1 - (t - 0.5) / 0.5);
        }

        var dx = Math.round(act.x * MAX_X * 10) / 10, dy = Math.round(act.y * MAX_Y * 10) / 10;
        if (Math.abs(dx - pintado.x) > 0.05 || Math.abs(dy - pintado.y) > 0.05 || Math.abs(c - pintado.c) > 0.01) {
          ojos.forEach(function (e) { pintarOjo(e, dx, dy, c); });
          pintado.x = dx; pintado.y = dy; pintado.c = c;
        }
      }
      requestAnimationFrame(bucle);
    }
  }

  /* ---------- Registro y carga de pestañas ---------- */
  window.registrarPestana = function (p) {
    if (!p || !p.id || typeof p.render !== "function") { console.warn("Pestaña inválida:", p); return; }
    pestanas.push(p);
  };

  function cargarScript(src) {
    return new Promise(function (ok) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { ok(true); };
      s.onerror = function () { console.warn("No se pudo cargar " + src + " (revisa pestanas/lista.js)"); ok(false); };
      document.body.append(s);
    });
  }
  function cargarTodas() {
    var lista = window.LISTA_PESTANAS || [];
    return lista.reduce(function (cadena, nombre) {
      return cadena.then(function () { return cargarScript("pestanas/" + nombre + ".js"); });
    }, Promise.resolve());
  }

  /* ---------- Menú de pestañas y navegación ---------- */
  function dibujarMenu() {
    var nav = document.getElementById("pestanas");
    nav.innerHTML = "";
    pestanas.forEach(function (p) {
      nav.append(h("a", { class: "pestana", href: "#" + p.id, "data-id": p.id },
        h("span", { class: "p-ico", "aria-hidden": "true", text: p.icono || "•" }),
        h("span", { class: "p-txt", text: p.titulo || p.id })));
    });
  }
  function mostrar(id) {
    var p = pestanas.filter(function (x) { return x.id === id; })[0] || pestanas[0];
    if (!p) return;
    var vista = document.getElementById("vista");
    vista.innerHTML = "";
    vista.style.animation = "none"; void vista.offsetWidth; vista.style.animation = "";
    try { p.render(vista); }
    catch (err) {
      console.error(err);
      vista.append(h("div", { class: "panel", text: "Esta sección tuvo un problema al cargar. Revisa el archivo pestanas/" + p.id + ".js" }));
    }
    activa = p.id;
    Array.prototype.forEach.call(document.querySelectorAll(".pestana"), function (a) {
      var on = a.getAttribute("data-id") === p.id;
      a.classList.toggle("activa", on);
      if (on) { a.setAttribute("aria-current", "page"); a.scrollIntoView({ inline: "center", block: "nearest" }); }
      else a.removeAttribute("aria-current");
    });
    document.title = (p.id === "inicio" ? "" : (p.titulo + " · ")) + "Vidiwill17 · Club de migajeros";
    window.scrollTo(0, 0);
    ganarUnaVez("tab:" + p.id, 5, "Exploraste «" + (p.titulo || p.id) + "»");
  }
  function desdeHash() { mostrar((location.hash || "#inicio").slice(1)); }

  /* ---------- API pública para las pestañas ---------- */
  window.VW = {
    h: h, store: store, toast: toast, datos: D,
    ganarXP: ganarXP, ganarUnaVez: ganarUnaVez,
    abrirVisor: abrirVisor, crearAvatar: crearAvatar,
    get pestanas() { return pestanas; }
  };

  /* ---------- Arranque ---------- */
  document.getElementById("anio").textContent = new Date().getFullYear();
  pintarXP();
  crearVisor();
  document.getElementById("xpChip").addEventListener("click", function () {
    var falta = XP_NIVEL - (xp % XP_NIVEL);
    toast("Nivel " + nivelDe(xp) + " · te faltan " + falta + " XP para el siguiente");
  });
  cargarTodas().then(function () {
    dibujarMenu();
    window.addEventListener("hashchange", desdeHash);
    desdeHash();
  });
})();
