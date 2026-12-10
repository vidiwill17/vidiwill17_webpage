/* Pestaña DIRECTOS Y REGLAS: plataformas, horario y reglas de la comunidad */
registrarPestana({
  id: "directos",
  titulo: "Directos y reglas",
  icono: "📡",
  descripcion: "En qué plataformas hago streams, mi horario diario y las reglas del club.",
  render: function (el) {
    var h = VW.h, D = VW.datos, H = D.horario;

    el.append(h("h2", { class: "seccion-titulo", html: "Dónde hago <b>directos</b>" }),
      h("p", { class: "seccion-sub", text: "Transmito en varias plataformas. Elige la que prefieras y dale a seguir para no perderte nada." }));

    var plataformas = (D.enlaces || []).filter(function (e) { return e.categoria === "Directos"; });
    el.append(h("div", { class: "enlaces-grid" }, plataformas.map(function (e) {
      return h("a", { class: "enlace", href: e.url, target: "_blank", rel: "noopener noreferrer",
        style: "--c:" + (e.color || "#a259ff"),
        onclick: function () { VW.ganarUnaVez("link:" + e.nombre, 10, "Abriste " + e.nombre); } },
        h("span", { class: "ico", "aria-hidden": "true", text: e.icono }),
        h("div", {}, h("h3", { text: e.nombre }), h("p", { text: e.texto })),
        h("span", { class: "flecha", "aria-hidden": "true", text: "➜" }));
    })));

    /* --- Horario --- */
    var estado = h("div", { class: "estado fuera" }, h("span", { class: "punto" }), h("span", { text: "…" }));
    var bloquesEl = h("div", { class: "bloques" });
    var distintaZona = new Date().getTimezoneOffset() !== -H.desfaseUTC * 60;

    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function hh(n) { return pad(n % 24) + ":00"; }
    function horaLocal(horaPeru) {
      var ahoraPE = new Date(Date.now() + H.desfaseUTC * 3600000);
      var t = Date.UTC(ahoraPE.getUTCFullYear(), ahoraPE.getUTCMonth(), ahoraPE.getUTCDate(), horaPeru) - H.desfaseUTC * 3600000;
      return new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
    function duracion(min) {
      var hr = Math.floor(min / 60), m = min % 60;
      return (hr ? hr + " h " : "") + m + " min";
    }
    function actualizar() {
      if (!estado.isConnected) { clearInterval(timer); return; }
      var ahoraPE = new Date(Date.now() + H.desfaseUTC * 3600000);
      var min = ahoraPE.getUTCHours() * 60 + ahoraPE.getUTCMinutes();
      var dentro = null, prox = null;
      H.bloques.forEach(function (b, i) {
        if (min >= b.inicio * 60 && min < b.fin * 60) dentro = i;
      });
      if (dentro === null) {
        prox = H.bloques.filter(function (b) { return b.inicio * 60 > min; })[0];
      }
      var txt, resta;
      if (dentro !== null) {
        resta = H.bloques[dentro].fin * 60 - min;
        txt = "Estamos dentro del horario de directos (termina en " + duracion(resta) + ").";
      } else if (prox) {
        resta = prox.inicio * 60 - min;
        txt = "Fuera de horario. El próximo bloque empieza en " + duracion(resta) + ".";
      } else {
        resta = 1440 - min + H.bloques[0].inicio * 60;
        txt = "Fuera de horario. El próximo bloque empieza en " + duracion(resta) + ".";
      }
      estado.className = "estado" + (dentro !== null ? "" : " fuera");
      estado.lastChild.textContent = txt;
      Array.prototype.forEach.call(bloquesEl.children, function (c, i) { c.classList.toggle("ahora", i === dentro); });
    }

    H.bloques.forEach(function (b, i) {
      bloquesEl.append(h("div", { class: "bloque" },
        h("div", {}, h("small", { text: "Bloque " + (i + 1) }), h("br"), h("b", { text: hh(b.inicio) + " – " + hh(b.fin) })),
        distintaZona ? h("small", { text: "En tu zona: " + horaLocal(b.inicio) + " – " + horaLocal(b.fin) }) : null));
    });
    var timer = setInterval(actualizar, 30000);

    var reglas = (D.reglas || []).map(function (r) {
      return h("div", { class: "regla" }, h("span", { class: "ico", "aria-hidden": "true", text: r.icono }),
        h("div", {}, h("h4", { text: r.titulo }), h("p", { text: r.texto })));
    });

    el.append(h("div", { class: "seccion dos-col" },
      h("div", { class: "panel" },
        h("h2", { class: "seccion-titulo", html: "Horario de <b>streams</b>" }),
        h("p", { class: "seccion-sub", text: H.dias + " · " + H.zona }),
        estado, bloquesEl,
        h("p", { class: "nota", text: "El horario es una guía. Para confirmar si estoy en vivo, revisa mis plataformas o el Discord." })),
      h("div", { class: "panel" },
        h("h2", { class: "seccion-titulo", html: "Reglas del <b>club</b>" }),
        h("p", { class: "seccion-sub", text: "Para que todos la pasemos bien en el chat, el Discord y el WhatsApp." }),
        h("div", { class: "reglas" }, reglas))));
    actualizar();
  }
});
