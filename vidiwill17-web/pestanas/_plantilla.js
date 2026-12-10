/* =====================================================================
   PLANTILLA PARA UNA PESTAÑA NUEVA
   ---------------------------------------------------------------------
   1) Copia este archivo y ponle otro nombre, por ejemplo: clips.js
   2) Cambia id (igual al nombre del archivo, sin .js), titulo, icono y descripcion
   3) Escribe el contenido dentro de render
   4) Añade "clips" a la lista en pestanas/lista.js
   Listo: aparece en el menú y en las tarjetas del inicio. No tocas nada más.
   ===================================================================== */
registrarPestana({
  id: "plantilla",
  titulo: "Mi pestaña",
  icono: "✨",
  descripcion: "Describe en una frase qué hay en esta pestaña.",
  render: function (el) {
    var h = VW.h;              // h("etiqueta", {opciones}, hijos...) crea elementos
    el.append(
      h("h2", { class: "seccion-titulo", html: "Mi <b>pestaña</b>" }),
      h("p", { class: "seccion-sub", text: "Escribe aquí lo que quieras mostrar." })
    );
    // Datos del streamer: VW.datos.streamer.nombre
    // Dar XP al visitante: VW.ganarUnaVez("mi-clave", 10, "Hiciste algo")
  }
});
