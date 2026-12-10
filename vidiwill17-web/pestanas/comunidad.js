/* Pestaña COMENTARIOS Y SUGERENCIAS: el mensaje se copia y se envía por Discord o WhatsApp */
registrarPestana({
  id: "comunidad",
  titulo: "Comentarios y sugerencias",
  icono: "💡",
  descripcion: "Cuéntame qué te gusta, qué mejorarías o qué juego quieres ver. Te leo en Discord y WhatsApp.",
  render: function (el) {
    var h = VW.h, D = VW.datos;
    var nombre = D.streamer.nombre;
    var discord = (D.enlaces || []).filter(function (e) { return e.nombre === "Discord"; })[0];
    var wsp = (D.enlaces || []).filter(function (e) { return e.nombre.indexOf("WhatsApp") >= 0; })[0];

    el.append(h("h2", { class: "seccion-titulo", html: "Comentarios y <b>sugerencias</b>" }),
      h("p", { class: "seccion-sub", text: "Tu opinión ayuda a mejorar los directos y esta página. Escribe tu mensaje y envíalo por la red que prefieras." }));

    var tipo = h("select", { id: "tipo" },
      h("option", { value: "Sugerencia", text: "💡 Sugerencia" }),
      h("option", { value: "Comentario", text: "💬 Comentario" }),
      h("option", { value: "Idea de juego para el stream", text: "🎮 Idea de juego para el stream" }),
      h("option", { value: "Problema en la página", text: "🛠️ Problema en la página" }));
    var texto = h("textarea", { id: "texto", maxlength: "800", placeholder: "Escribe aquí tu mensaje…" });

    function armar() { return "[" + tipo.value + " para " + nombre + "]\n" + texto.value.trim(); }
    function copiar(txt) {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt);
      return new Promise(function (ok, no) {
        var t = document.createElement("textarea"); t.value = txt; document.body.append(t); t.select();
        try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); } t.remove();
      });
    }
    function enviar(enlace) {
      if (!texto.value.trim()) { VW.toast("Escribe primero tu mensaje ✍️"); texto.focus(); return; }
      var abrir = function () { window.open(enlace.url, "_blank", "noopener"); };
      copiar(armar()).then(function () {
        VW.toast("📋 Mensaje copiado. Pégalo en " + enlace.nombre);
        VW.ganarUnaVez("sugerencia", 15, "Enviaste una sugerencia");
        setTimeout(abrir, 700);
      }, function () { VW.toast("No pude copiar. Selecciona el texto y cópialo a mano."); abrir(); });
    }

    el.append(h("div", { class: "dos-col" },
      h("div", { class: "panel form" },
        h("label", {}, "¿Qué quieres enviar?", tipo),
        h("label", {}, "Tu mensaje", texto),
        h("div", { class: "form-botones" },
          discord ? h("button", { class: "btn btn-primario", type: "button", text: "🎧 Copiar y abrir Discord", onclick: function () { enviar(discord); } }) : null,
          wsp ? h("button", { class: "btn btn-sec", type: "button", text: "💬 Copiar y abrir WhatsApp", onclick: function () { enviar(wsp); } }) : null)),
      h("div", { class: "panel" },
        h("h3", { class: "seccion-titulo", html: "¿Cómo <b>funciona</b>?" }),
        h("div", { class: "pasos" },
          h("div", { class: "paso" }, h("p", { text: "Elige el tipo de mensaje y escríbelo en el cuadro." })),
          h("div", { class: "paso" }, h("p", { text: "Pulsa Discord o WhatsApp: tu mensaje se copia solo." })),
          h("div", { class: "paso" }, h("p", { text: "Se abre la app o el enlace del club. Pega el mensaje y envíalo." }))),
        h("p", { class: "nota", text: "Tu mensaje no pasa por ningún servidor de esta página: lo envías tú directamente en tu app. ¡Gracias por ayudar al club! 🍪" }))));
  }
});
