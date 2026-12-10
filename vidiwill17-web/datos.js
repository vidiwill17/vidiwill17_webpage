/* =====================================================================
   datos.js  ·  AQUÍ EDITAS TODO EL CONTENIDO DE TU PÁGINA
   ---------------------------------------------------------------------
   Regla de oro: cambia solo lo que está entre comillas "..." y NO borres
   las comas ni las llaves { }. Guarda el archivo y recarga la página.
   ===================================================================== */

window.DATOS = {

  /* ---------- 1. TÚ ---------- */
  streamer: {
    nombre: "Vidiwill17",
    eslogan: "Bienvenido al club de migajeros",
    juegos: ["Minecraft", "GTA V"],
    descripcion:
      "Soy Vidiwill17, streamer de videojuegos. Hago directos casi todos los días, " +
      "sobre todo de Minecraft y GTA V, con una comunidad que se ríe de todo y comparte hasta la última migaja. " +
      "Esta página es el punto de encuentro del club: aquí tienes todos mis enlaces, mis horarios, " +
      "una galería, minijuegos con XP y un rincón para mandarme tus ideas.",
    /* Personaje: déjalo vacío ("") para usar tu personaje animado (ojos que siguen el
       mouse y parpadeo). Si pones una ruta de imagen (ej: "imagenes/otra.png"), se usa esa imagen fija. */
    avatar: ""
  },

  /* ---------- 2. ENLACES ----------
     categoria: "Comunidad" o "Directos" (puedes inventar otras).
     principal: true  -> tarjeta grande y destacada (usa solo en una). */
  enlaces: [
    {
      nombre: "Discord",
      texto: "El servidor del club: charla, eventos y avisos.",
      url: "https://discord.gg/EzqAYMAUZ4",
      icono: "🎧", color: "#8b6cff", categoria: "Comunidad", principal: true
    },
    {
      nombre: "Grupo de WhatsApp",
      texto: "Entra al grupo y entérate de todo al instante.",
      url: "https://chat.whatsapp.com/C7EJju77V0gC7EIuS0Ewe1?s=cl&p=a&iam=2",
      icono: "💬", color: "#25d366", categoria: "Comunidad"
    },
    {
      nombre: "Facebook",
      texto: "¿Me sigues en Facebook, plis?",
      url: "https://www.facebook.com/profile.php?id=61596948027834",
      icono: "👍", color: "#4a8bff", categoria: "Comunidad"
    },
    {
      nombre: "Twitch",
      texto: "Mis directos en Twitch.",
      url: "https://www.twitch.tv/vidiwill17",
      icono: "🎮", color: "#a259ff", categoria: "Directos"
    },
    {
      nombre: "Kick",
      texto: "Mis directos en Kick.",
      url: "https://kick.com/vidiwill17",
      icono: "⚡", color: "#53fc18", categoria: "Directos"
    },
    {
      nombre: "Starvios",
      texto: "Mis directos en Starvios.",
      url: "https://starvios.com/vidiwill17",
      icono: "⭐", color: "#ffb02e", categoria: "Directos"
    },
    {
      nombre: "TikTok",
      texto: "Clips cortos y momentos del canal.",
      url: "https://www.tiktok.com/@vidiwill17?lang=es-419",
      icono: "🎵", color: "#ff3d81", categoria: "Directos"
    }
    // Para añadir YouTube: pon una coma después de la llave de TikTok,
    // copia el bloque de abajo (sin las dos barras del inicio) y pon tu enlace:
    // {
    //   nombre: "YouTube",
    //   texto: "Videos y resúmenes de mis directos.",
    //   url: "https://www.youtube.com/@TU_CANAL",
    //   icono: "▶️", color: "#ff3b3b", categoria: "Directos"
    // }
  ],

  /* ---------- 3. HORARIO DE DIRECTOS ----------
     Horas en formato 24 h (21 = 9 pm, 24 = medianoche). */
  horario: {
    dias: "Todos los días",
    zona: "hora de Perú (UTC-5)",
    desfaseUTC: -5,
    bloques: [
      { inicio: 10, fin: 13 },
      { inicio: 16, fin: 19 },
      { inicio: 21, fin: 24 }
    ]
  },

  /* ---------- 4. REGLAS DE LA COMUNIDAD ---------- */
  reglas: [
    { icono: "🤝", titulo: "Respeto primero",
      texto: "Aquí se viene a pasarla bien. Nada de insultos, odio ni acoso." },
    { icono: "🚫", titulo: "Sin spam ni autopromo",
      texto: "No repitas mensajes ni publiques enlaces de otros canales sin permiso." },
    { icono: "🙈", titulo: "Cuidado con los spoilers",
      texto: "Si vas a contar algo de un juego, avisa antes." },
    { icono: "🍪", titulo: "Las migajas se comparten",
      texto: "Ayuda a los nuevos y bromea con cariño: este es el club de migajeros." },
    { icono: "📜", titulo: "Reglas de cada plataforma",
      texto: "Respeta también las normas de Twitch, Kick, Discord y WhatsApp." }
  ],

  /* ---------- 5. GALERÍA / FEED ----------
     Cambia "archivo" por tu propia imagen (ponla en la carpeta imagenes/).
     Estas 6 son ilustraciones de ejemplo: reemplázalas cuando quieras. */
  galeria: [
    { archivo: "imagenes/galeria-1.jpg", etiqueta: "Roblox",
      titulo: "Escaladores en equipo",
      descripcion: "Llegando al Campamento #2 junto a la tripulación. En la montaña se sube en grupo." },
    { archivo: "imagenes/galeria-2.jpg", etiqueta: "Roblox",
      titulo: "Rumbo a los 4853 m",
      descripcion: "Cada metro cuenta: aquí vamos a 4853 m de altura, con buena compañía y mucha energía." },
    { archivo: "imagenes/galeria-3.jpg", etiqueta: "Roblox",
      titulo: "Expedición en la cueva",
      descripcion: "Exploradores del club avanzando por una cueva nevada, con todo el equipo a mano." },
    { archivo: "imagenes/galeria-4.jpg", etiqueta: "Roblox",
      titulo: "Selfie en Crestora Peak",
      descripcion: "La cima de Crestora Peak, a 4302 m. Prueba superada y foto de recuerdo." },
    { archivo: "imagenes/galeria-5.jpg", etiqueta: "Roblox",
      titulo: "Skip Stage y buena onda",
      descripcion: "Momentos random con gente del servidor: aquí también se viene a reírse un rato." },
    { archivo: "imagenes/galeria-6.jpg", etiqueta: "Minecraft", posicion: "50% 30%",
      titulo: "¡Moriste!",
      descripcion: "A veces el invierno gana. Las arañas también. Pero siempre se reaparece." }
  ]
};
