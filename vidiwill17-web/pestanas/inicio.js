/* Pestaña INICIO: presentación del streamer, menú principal y feed */
registrarPestana({
  id: "inicio",
  titulo: "Inicio",
  icono: "🏠",
  descripcion: "",
  render: function (el) {
    var h = VW.h, D = VW.datos, S = D.streamer;
    var discord = (D.enlaces || []).filter(function (e) { return e.principal; })[0] || (D.enlaces || [])[0];

    /* --- Presentación (hero) --- */
    var avatarCaja = h("div", { class: "avatar-caja" });
    var hero = h("section", { class: "hero" },
      h("div", {},
        h("div", { class: "hero-etiqueta" },
          S.juegos.map(function (j) { return h("span", { class: "chip", text: j }); }),
          h("span", { class: "chip", text: "Streamer" })),
        h("h1", { text: S.nombre, "data-text": S.nombre }),
        h("p", { class: "eslogan", text: S.eslogan }),
        h("p", { class: "hero-intro", text: S.descripcion }),
        h("div", { class: "hero-botones" },
          h("a", { class: "btn btn-primario", href: "#directos", text: "📡 Ver dónde hago directos" }),
          discord ? h("a", { class: "btn btn-sec", href: discord.url, target: "_blank", rel: "noopener",
            text: discord.icono + " Unirme a " + discord.nombre,
            onclick: function () { VW.ganarUnaVez("link:" + discord.nombre, 10, "Abriste " + discord.nombre); } }) : null)),
      h("div", { class: "hero-av" }, avatarCaja, h("p", { class: "avatar-pista", text: "👀 Mueve el mouse (o el dedo): me gusta mirar lo que haces" })));
    el.append(hero);
    VW.crearAvatar(avatarCaja);

    /* --- Cinta de texto --- */
    var palabras = S.juegos.concat([S.eslogan, "Directos todos los días", "Únete al club"]);
    var fila = palabras.concat(palabras).concat(palabras).concat(palabras);
    var pista = h("div", { class: "ticker-pista" }, fila.map(function (t) { return h("span", { text: "★ " + t.toUpperCase() }); }));
    el.append(h("div", { class: "ticker", "aria-hidden": "true" }, pista));

    /* --- Menú principal: explica qué hay en la página --- */
    var tarjetas = VW.pestanas.filter(function (p) { return p.id !== "inicio"; }).map(function (p) {
      return h("a", { class: "menu-card", href: "#" + p.id },
        h("span", { class: "ico", text: p.icono || "•" }),
        h("h3", { text: p.titulo }),
        h("p", { text: p.descripcion || "" }),
        h("span", { class: "ir", text: "Entrar →" }));
    });
    el.append(h("section", { class: "seccion" },
      h("h2", { class: "seccion-titulo", html: "¿Qué es <b>esta página</b>?" }),
      h("p", { class: "seccion-sub", text: "Es la base del club: una página para conocerme, ver cuándo estoy en directo y llegar rápido a todas mis redes. Elige una sección:" }),
      h("div", { class: "menu-grid" }, tarjetas)));

    /* --- Feed --- */
    var lista = D.galeria || [];
    var posts = lista.map(function (it, i) {
      var img = h("img", { src: it.archivo, alt: it.titulo, loading: "lazy", style: it.posicion ? "object-position:" + it.posicion : null });
      img.onerror = function () { img.replaceWith(h("div", { class: "ph", text: "Imagen no encontrada: " + it.archivo })); };
      return h("article", { class: "post" },
        h("a", { class: "post-img", href: "#galeria", "aria-label": "Ampliar " + it.titulo,
          onclick: function (e) { e.preventDefault(); VW.abrirVisor(lista, i); } }, img),
        h("div", { class: "post-cuerpo" },
          it.etiqueta ? h("span", { class: "chip", text: it.etiqueta }) : null,
          h("h3", { text: it.titulo }),
          h("p", { text: it.descripcion })));
    });
    el.append(h("section", { class: "seccion" },
      h("h2", { class: "seccion-titulo", html: "Novedades del <b>club</b>" }),
      h("p", { class: "seccion-sub", text: "Un vistazo a lo que se vive por aquí. Toca una imagen para verla en grande." }),
      h("div", { class: "feed" }, posts)));
  }
});
