# Web de Vidiwill17 (v3 neón)

## Cómo verla en tu computadora
Descomprime el ZIP y haz doble clic en `index.html`. (Las fuentes bonitas solo cargan con internet.)

## Cómo cambiar tus datos
Abre `datos.js` con el Bloc de notas. Cambia solo lo que está entre comillas. Guarda y recarga.
- Enlaces, horario, reglas, galería y textos: todo está en ese archivo.
- **Tu personaje:** ya está en `imagenes/personaje/` (sus ojos siguen al mouse y parpadea). Si algún día quieres una imagen fija distinta, pon su ruta en `avatar:` dentro de `datos.js`.
- **Tus imágenes de galería:** ponlas en la carpeta `imagenes/` y cambia el nombre en `archivo:`.
- **YouTube:** hay un bloque de ejemplo comentado dentro de `enlaces` en `datos.js`.

## Cómo añadir una pestaña nueva
1. Copia `pestanas/_plantilla.js`, renómbrala (ej. `clips.js`) y edítala.
2. Añade `"clips"` a la lista en `pestanas/lista.js`.
No se toca nada más.

## Cómo publicarla gratis (Netlify Drop)
1. Entra a https://app.netlify.com/drop (crea una cuenta gratis si te la pide).
2. Arrastra la **carpeta completa** (la descomprimida, con index.html dentro) a la zona de subida.
3. Te da un enlace público. Puedes cambiar el nombre en Site configuration > Change site name.
4. Para actualizar: en tu sitio, pestaña Deploys, arrastra de nuevo la carpeta.
