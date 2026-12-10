/* Pestaña GALERÍA: cuadrícula con filtros y visor ampliado */
registrarPestana({
  id: "galeria",
  titulo: "Galería",
  icono: "🖼️",
  descripcion: "Imágenes y momentos del club, cada una con su historia. Toca para ampliar.",
  render: function (el) {
    var h = VW.h, todas = VW.datos.galeria || [];
    el.append(h("h2", { class: "seccion-titulo", html: "<b>Galería</b> del club" }),
      h("p", { class: "seccion-sub", text: "Toca cualquier imagen para verla en grande. Cada imagen que veas por primera vez te da XP." }));

    var etiquetas = ["Todas"];
    todas.forEach(function (g) { if (g.etiqueta && etiquetas.indexOf(g.etiqueta) < 0) etiquetas.push(g.etiqueta); });
    var grid = h("div", { class: "galeria-grid" });
    var filtros = h("div", { class: "filtros", role: "group", "aria-label": "Filtrar por etiqueta" });

    function pintar(filtro) {
      grid.innerHTML = "";
      var visibles = todas.filter(function (g) { return filtro === "Todas" || g.etiqueta === filtro; });
      visibles.forEach(function (g, i) {
        var img = h("img", { src: g.archivo, alt: g.titulo, loading: "lazy", style: g.posicion ? "object-position:" + g.posicion : null });
        img.onerror = function () { img.replaceWith(h("div", { class: "ph", text: "Imagen no encontrada" })); };
        grid.append(h("button", { class: "tarjeta", type: "button", "aria-label": "Ampliar " + g.titulo,
          onclick: function () { VW.abrirVisor(visibles, i); } },
          h("div", { class: "img" }, img),
          h("div", { class: "info" },
            g.etiqueta ? h("span", { class: "chip", text: g.etiqueta }) : null,
            h("h3", { text: g.titulo }),
            h("p", { text: g.descripcion }))));
      });
      Array.prototype.forEach.call(filtros.children, function (b) { b.classList.toggle("activo", b.textContent === filtro); });
    }
    etiquetas.forEach(function (t) {
      filtros.append(h("button", { class: "filtro", type: "button", text: t, onclick: function () { pintar(t); } }));
    });
    el.append(filtros, grid);
    pintar("Todas");
  }
});
