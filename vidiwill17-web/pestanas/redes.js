/* Pestaña REDES SOCIALES: todos los enlaces agrupados por categoría */
registrarPestana({
  id: "redes",
  titulo: "Redes sociales",
  icono: "🔗",
  descripcion: "Todos mis enlaces en un solo lugar: Discord, WhatsApp, Facebook y mis plataformas de directo.",
  render: function (el) {
    var h = VW.h, D = VW.datos;
    el.append(h("h2", { class: "seccion-titulo", html: "Redes <b>sociales</b>" }),
      h("p", { class: "seccion-sub", text: "Elige dónde quieres encontrarme. Cada enlace que abras te da XP." }));

    function tarjeta(e) {
      return h("a", { class: "enlace" + (e.principal ? " principal" : ""), href: e.url, target: "_blank",
        rel: "noopener noreferrer", style: "--c:" + (e.color || "#a259ff"),
        onclick: function () { VW.ganarUnaVez("link:" + e.nombre, 10, "Abriste " + e.nombre); } },
        h("span", { class: "ico", "aria-hidden": "true", text: e.icono || "🔗" }),
        h("div", {},
          e.principal ? h("span", { class: "insignia", text: "RECOMENDADO" }) : null,
          h("h3", { text: e.nombre }),
          h("p", { text: e.texto || "" })),
        h("span", { class: "flecha", "aria-hidden": "true", text: "➜" }));
    }

    var orden = [], grupos = {};
    (D.enlaces || []).forEach(function (e) {
      var c = e.categoria || "Otros";
      if (!grupos[c]) { grupos[c] = []; orden.push(c); }
      grupos[c].push(e);
    });
    orden.forEach(function (c) {
      var items = grupos[c].slice().sort(function (a, b) { return (b.principal ? 1 : 0) - (a.principal ? 1 : 0); });
      el.append(h("h3", { class: "grupo-titulo", text: c }),
        h("div", { class: "enlaces-grid" }, items.map(tarjeta)));
    });
  }
});
