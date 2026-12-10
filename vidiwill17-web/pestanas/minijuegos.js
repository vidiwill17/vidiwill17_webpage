/* Pestaña MINIJUEGOS: "La paloma migajera" (canvas) y "Test de clics" */
registrarPestana({
  id: "minijuegos",
  titulo: "Minijuegos",
  icono: "🕹️",
  descripcion: "Guía a una paloma para atrapar migajas de pan y rompe tu récord. Ganas XP al jugar.",
  render: function (el) {
    var h = VW.h;
    el.append(h("h2", { class: "seccion-titulo", html: "<b>Mini</b>juegos" }),
      h("p", { class: "seccion-sub", text: "Juega, bate tu récord y sube de nivel. Tu progreso se guarda en este dispositivo." }));

    var zona = h("div");
    var sel = h("div", { class: "juego-sel" });
    var botones = [
      { id: "migajas", txt: "🕊️ La paloma migajera", fn: juegoMigajas },
      { id: "clics", txt: "👆 Test de clics", fn: juegoClics }
    ];
    function elegir(b) {
      zona.innerHTML = "";
      b.fn(zona);
      Array.prototype.forEach.call(sel.children, function (x) { x.classList.toggle("activo", x.getAttribute("data-id") === b.id); });
    }
    botones.forEach(function (b) {
      sel.append(h("button", { class: "filtro", type: "button", "data-id": b.id, text: b.txt, onclick: function () { elegir(b); } }));
    });
    el.append(sel, zona);
    elegir(botones[0]);

    /* ======== Juego 1: La paloma migajera ======== */
    function juegoMigajas(caja) {
      var W = 640, HH = 400, DUR = 25, SUELO = HH - 44;
      var canvas = h("canvas", { class: "juego", width: W, height: HH, "aria-label": "Juego: paloma que atrapa migajas de pan" });
      var ctx = canvas.getContext("2d");
      var record = VW.store.get("rec_paloma", 0);
      var spTiempo = h("b", { text: DUR }), spPuntos = h("b", { text: 0 }), spCombo = h("b", { text: "x1" }), spRecord = h("b", { text: record });
      var tit = h("h3", { text: "🕊️ La paloma migajera" });
      var sub = h("p", { text: "Mueve el mouse o el dedo para guiar a la paloma y atrapa las migajas de pan antes de que toquen el suelo. Si atrapas varias seguidas, el combo multiplica tus puntos." });
      var btn = h("button", { class: "btn btn-primario", type: "button", text: "▶ Jugar" });
      var cubierta = h("div", { class: "cubierta" }, tit, sub, btn);

      caja.append(
        h("div", { class: "hud" },
          h("span", {}, "TIEMPO ", spTiempo), h("span", {}, "PUNTOS ", spPuntos),
          h("span", {}, "COMBO ", spCombo), h("span", {}, "RÉCORD ", spRecord)),
        h("div", { class: "lienzo-caja" }, canvas, cubierta));

      var estado = "listo", migajas = [], puntos = 0, tiempo = DUR, spawn = 0, last = 0;
      var px = W / 2, objetivo = W / 2, dir = 1, caminar = 0, pico = 0;
      var racha = 0, perdidas = 0, efectos = [];

      function aleatorio(a, b) { return a + Math.random() * (b - a); }
      function multiplicador() { return Math.min(3, 1 + Math.floor(racha / 5)); }
      function iniciar() {
        migajas = []; efectos = []; puntos = 0; tiempo = DUR; spawn = 0; racha = 0; perdidas = 0; pico = 0;
        estado = "jugando"; cubierta.style.display = "none"; last = performance.now();
        spPuntos.textContent = 0; spCombo.textContent = "x1";
        requestAnimationFrame(bucle);
      }
      function fin() {
        estado = "fin";
        var nuevo = puntos > record;
        if (nuevo) { record = puntos; VW.store.set("rec_paloma", record); spRecord.textContent = record; }
        var xp = Math.max(0, Math.min(40, Math.round(puntos / 2)));
        if (xp) VW.ganarXP(xp, "Jugaste con la paloma");
        tit.textContent = nuevo && puntos > 0 ? "🏆 ¡Nuevo récord!" : "¡Se acabó el tiempo!";
        sub.textContent = "Hiciste " + puntos + " puntos y se te cayeron " + perdidas + " migajas. Récord: " + record + ".";
        btn.textContent = "↻ Jugar otra vez";
        cubierta.style.display = "";
      }
      function mover(e) {
        var r = canvas.getBoundingClientRect();
        objetivo = Math.max(40, Math.min(W - 40, (e.clientX - r.left) * (W / r.width)));
      }
      canvas.addEventListener("pointermove", mover);
      canvas.addEventListener("pointerdown", mover);
      function teclas(e) {
        if (!canvas.isConnected) { window.removeEventListener("keydown", teclas); return; }
        if (e.key === "ArrowLeft") { objetivo = Math.max(40, objetivo - 60); e.preventDefault(); }
        if (e.key === "ArrowRight") { objetivo = Math.min(W - 40, objetivo + 60); e.preventDefault(); }
      }
      window.addEventListener("keydown", teclas);
      btn.addEventListener("click", iniciar);

      function crearMigaja(trans) {
        var grande = Math.random() < 0.18;
        var pts = [], n = 7, r = grande ? 13 : 7;
        for (var i = 0; i < n; i++) pts.push([Math.cos(i / n * 6.283) * r * aleatorio(0.7, 1.15), Math.sin(i / n * 6.283) * r * aleatorio(0.7, 1.15)]);
        migajas.push({ x: aleatorio(30, W - 30), y: -16, r: r, grande: grande, pts: pts,
          v: aleatorio(110, 170) + trans * 5, rot: aleatorio(0, 6), vr: aleatorio(-2, 2) });
      }
      function dibujarMigaja(m) {
        ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.rot);
        ctx.beginPath(); m.pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
        ctx.fillStyle = m.grande ? "#f0cf92" : "#ecc98a"; ctx.fill();
        ctx.lineWidth = m.grande ? 3 : 2; ctx.strokeStyle = m.grande ? "#b9772f" : "#c48a45"; ctx.stroke();
        if (m.grande) { ctx.fillStyle = "#d9a85e"; [[-4, -3], [3, 2], [-1, 5]].forEach(function (c) { ctx.beginPath(); ctx.arc(c[0], c[1], 1.6, 0, 6.3); ctx.fill(); }); }
        ctx.restore();
      }
      function dibujarPaloma() {
        var bob = Math.sin(caminar) * 2;
        ctx.save(); ctx.translate(px, SUELO); ctx.scale(dir * 1.25, 1.25);
        ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(0, 2, 30, 5, 0, 0, 6.3); ctx.fill();
        ctx.strokeStyle = "#ff9a3d"; ctx.lineWidth = 3; ctx.lineCap = "round";
        var pasoL = Math.sin(caminar) * 4;
        ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-6 + pasoL, 0); ctx.moveTo(6, -12); ctx.lineTo(6 - pasoL, 0); ctx.stroke();
        ctx.fillStyle = "#6d7390"; ctx.beginPath(); ctx.moveTo(-22, -30 + bob); ctx.lineTo(-44, -24 + bob); ctx.lineTo(-40, -38 + bob); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#a5abc4"; ctx.beginPath(); ctx.ellipse(0, -26 + bob, 30, 19, -0.05, 0, 6.3); ctx.fill();
        ctx.fillStyle = "#7f86a6"; ctx.beginPath(); ctx.ellipse(-6, -25 + bob, 19, 11, 0.25, 0, 6.3); ctx.fill();
        ctx.strokeStyle = "#5c6385"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-18, -22 + bob); ctx.lineTo(4, -20 + bob); ctx.moveTo(-16, -27 + bob); ctx.lineTo(2, -26 + bob); ctx.stroke();
        var cy = -44 + bob + pico * 12;
        ctx.fillStyle = "#8f96b3"; ctx.beginPath(); ctx.arc(22, cy, 11, 0, 6.3); ctx.fill();
        var gr = ctx.createLinearGradient(14, cy, 28, cy + 14); gr.addColorStop(0, "#39ff88"); gr.addColorStop(1, "#a259ff");
        ctx.fillStyle = gr; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.ellipse(18, cy + 9, 9, 7, 0.4, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffb86b"; ctx.beginPath(); ctx.moveTo(31, cy - 2); ctx.lineTo(42, cy + 2 + pico * 2); ctx.lineTo(31, cy + 5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ff7a3d"; ctx.beginPath(); ctx.arc(25, cy - 3, 3.4, 0, 6.3); ctx.fill();
        ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(25.6, cy - 3, 1.6, 0, 6.3); ctx.fill();
        ctx.restore();
      }
      function bucle(now) {
        if (!canvas.isConnected || estado !== "jugando") return;
        var dt = Math.min(0.05, (now - last) / 1000); last = now;
        tiempo -= dt; var trans = DUR - tiempo;
        if (tiempo <= 0) { tiempo = 0; spTiempo.textContent = 0; dibujar(); fin(); return; }
        var d = objetivo - px, paso = 520 * dt;
        if (Math.abs(d) > 2) { var mv = Math.sign(d) * Math.min(Math.abs(d), paso); px += mv; dir = d > 0 ? 1 : -1; caminar += dt * 22; }
        pico = Math.max(0, pico - dt * 6);
        spawn -= dt;
        if (spawn <= 0) { crearMigaja(trans); spawn = Math.max(0.28, 0.75 - trans * 0.02); }
        for (var i = migajas.length - 1; i >= 0; i--) {
          var m = migajas[i]; m.y += m.v * dt; m.rot += m.vr * dt;
          var cabezaX = px + dir * 28, cabezaY = SUELO - 55;
          var atrapada = m.y + m.r > cabezaY - 6 && m.y - m.r < SUELO - 10 && Math.abs(m.x - px) < 38 + m.r * 0.5;
          if (atrapada) {
            racha++; var mult = multiplicador(); var g = (m.grande ? 3 : 1) * mult; puntos += g; pico = 1;
            efectos.push({ x: m.x, y: m.y, t: 0.7, txt: "+" + g, c: "#39ff88" });
            migajas.splice(i, 1);
          } else if (m.y > SUELO + 2) {
            racha = 0; perdidas++;
            efectos.push({ x: m.x, y: SUELO - 6, t: 0.4, txt: "", c: "#ff3d81" });
            migajas.splice(i, 1);
          }
        }
        spPuntos.textContent = puntos; spTiempo.textContent = Math.ceil(tiempo); spCombo.textContent = "x" + multiplicador();
        dibujar();
        requestAnimationFrame(bucle);
      }
      function dibujar() {
        var g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, "#1a0f40"); g.addColorStop(1, "#08060f");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
        ctx.fillStyle = "rgba(162,89,255,.12)";
        for (var x = 0, hs = [60, 110, 80, 140, 70, 120, 90, 100, 60, 130, 85, 115]; x < W; x += 56) ctx.fillRect(x, SUELO - hs[(x / 56) | 0 % 12], 46, hs[(x / 56) | 0 % 12]);
        ctx.fillStyle = "#120a28"; ctx.fillRect(0, SUELO, W, HH - SUELO);
        ctx.fillStyle = "#39ff88"; ctx.shadowColor = "#39ff88"; ctx.shadowBlur = 12; ctx.fillRect(0, SUELO, W, 3); ctx.shadowBlur = 0;
        migajas.forEach(dibujarMigaja);
        dibujarPaloma();
        efectos = efectos.filter(function (e) {
          e.t -= 0.016; e.y -= 0.8; ctx.globalAlpha = Math.max(0, Math.min(1, e.t * 2));
          if (e.txt) { ctx.fillStyle = e.c; ctx.font = "bold 20px Arial"; ctx.textAlign = "center"; ctx.fillText(e.txt, e.x, e.y - 20); }
          else { ctx.strokeStyle = e.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.x, e.y, (0.4 - e.t) * 60, 0, 6.3); ctx.stroke(); }
          ctx.globalAlpha = 1; return e.t > 0;
        });
      }
      dibujar();
    }

    /* ======== Juego 2: Test de clics ======== */
    function juegoClics(caja) {
      var DUR = 10, record = VW.store.get("rec_clics", 0), n = 0, activo = false, resta = DUR, timer = null;
      var num = h("div", { class: "clic-num", text: "0" });
      var info = h("p", { class: "seccion-sub", text: "Pulsa el botón para empezar y haz clic lo más rápido que puedas durante 10 segundos." });
      var btn = h("button", { class: "clic-btn", type: "button", text: "¡EMPEZAR!" });
      var rec = h("b", { text: record });
      caja.append(h("div", { class: "hud" }, h("span", {}, "TIEMPO ", h("b", { id: "tclic", text: DUR })), h("span", {}, "RÉCORD ", rec)),
        h("div", { class: "panel clic-zona" }, info, num, btn));
      var tEl = caja.querySelector("#tclic");
      btn.addEventListener("click", function () {
        if (!activo) {
          activo = true; n = 1; resta = DUR; num.textContent = "1"; btn.textContent = "¡CLIC!";
          info.textContent = "¡Rápido, rápido!";
          var ini = Date.now();
          timer = setInterval(function () {
            if (!btn.isConnected) { clearInterval(timer); return; }
            resta = Math.max(0, DUR - (Date.now() - ini) / 1000);
            tEl.textContent = Math.ceil(resta);
            if (resta <= 0) terminar();
          }, 100);
        } else { n++; num.textContent = n; }
      });
      function terminar() {
        clearInterval(timer); activo = false;
        var nuevo = n > record;
        if (nuevo) { record = n; VW.store.set("rec_clics", record); rec.textContent = record; }
        VW.ganarXP(Math.min(30, Math.round(n / 3)), "Test de clics");
        info.textContent = (nuevo ? "🏆 ¡Nuevo récord! " : "") + "Hiciste " + n + " clics (" + (n / DUR).toFixed(1) + " por segundo).";
        btn.textContent = "↻ OTRA VEZ"; tEl.textContent = DUR;
      }
    }
  }
});
