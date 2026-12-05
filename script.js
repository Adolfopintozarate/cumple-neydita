// ============================================================================
// PERSONALIZACIÓN RÁPIDA (Puedes editar cualquiera de estos textos fácilmente)
// ============================================================================
const PERSONALIZACION = {
  nombreCorto: "Neyda",
  nombreCompleto: "Neyda Victoria Copa Tellez",
  fechaTexto: "🌸 5 de Diciembre • Tu Día Especial 🌸",
  subtituloHero:
    "Aunque hoy estés en Potosí y las cosas en el país no hayan dejado que tu familia venga a festejar contigo en Sucre como estaba planeado, quería abrazarte a la distancia y recordarte que eres una niña muy especial para mí.",

  rosas: [
    {
      titulo: "Por ser una chiquita bonita",
      mensaje:
        "Esta primera rosa es por lo hermosa que eres por dentro y por fuera, mi chiquita bonita. Tienes una dulzura que enamora sin esfuerzo."
    },
    {
      titulo: "Por la paz que me das",
      mensaje:
        "Esta rosa es por esa calma tan linda que siento cuando estoy contigo. A tu lado todo se vuelve más bonito, ligero y especial."
    },
    {
      titulo: "Por tus risas y tu mirada",
      mensaje:
        "Esta rosa guarda cada sonrisa que me regalas cuando salimos. Contigo cualquier mañana normal se vuelve un recuerdo precioso."
    },
    {
      titulo: "Por todo el tiempo hablando",
      mensaje:
        "Esta rosa es por todas esas horas conversando desde hace tanto tiempo, donde siempre encuentro un motivo más para quererte cerca."
    },
    {
      titulo: "Por la luz tan bonita que tienes",
      mensaje:
        "Esta última rosa es para desearte que nunca se apague esa sonrisa tuya que tanto me gusta. Que la vida te regale mil motivos para ser feliz hoy y siempre, porque eres una niña increíble."
    }
  ],

  tarjetas: [
    {
      emoji: "🌟",
      titulo: "Tu inteligencia y dedicación",
      pista: "Toca para leer",
      mensaje:
        "Admiro muchísimo lo inteligente, capaz y dedicada que eres en todo lo que haces. Ver el empeño y la pasión que le pones a cada cosa me encanta."
    },
    {
      emoji: "🌳",
      titulo: "Conocer los parques contigo",
      pista: "Toca para leer",
      mensaje:
        "Lo que más me encanta es recorrer y conocer los parques contigo. Caminar a tu paso, ver paisajes nuevos y platicar sin prisas es mi plan favorito."
    },
    {
      emoji: "💬",
      titulo: "Nuestras pláticas y salidas",
      pista: "Toca para leer",
      mensaje:
        "Llevamos ya un buen tiempo hablando y varias salidas juntos, y en cada una confirmo lo bien que me haces sentir cuando estás conmigo."
    },
    {
      emoji: "🌸",
      titulo: "Lo auténtica que eres",
      pista: "Toca para leer",
      mensaje:
        "Me encanta que contigo todo se siente real y sincero. No necesitas esforzarte para brillar; simplemente siendo tú misma ya me encantas."
    }
  ],

  cartaSaludo: "Querida Neyda,",
  cartaParrafos: [
    "Todo lo de arriba es solo una pequeña muestra de lo que siento, pero quiero decirte algo más: gracias por existir, por tu confianza y por dejarme ser parte de tus días.",
    "Hoy que cumples un año más de vida, te deseo calma cuando los días se pongan difíciles, alegría en las cosas simples y toda la fuerza para alcanzar cada sueño que guardas. Ojalá la vida te devuelva multiplicado todo lo bonito que regalas sin darte cuenta.",
    "No sé todo lo que nos espera más adelante, pero sí tengo claro que quiero seguir coincidiendo contigo, celebrar tus logros de cerca y seguir cuidando esto tan bonito que estamos construyendo juntos.",
    "Hoy celébrate en grande, porque te mereces el mundo entero. ¡Feliz cumpleaños!"
  ],
  cartaDespedida: "Con todo mi cariño,",
  cartaFirma: "Adolfo 😊",

  valeTexto:
    "Vale por una salida especial juntos en Sucre, en el momento que podamos coincidir. No importa el plan exacto ni la hora: sé que contigo siempre será especial celebrar tu día."
};

// ============================================================================
// INICIALIZACIÓN DEL CONTENIDO
// ============================================================================
function cargarTextos() {
  document.getElementById("birthday-date").textContent = PERSONALIZACION.fechaTexto;
  document.getElementById("first-name").textContent = PERSONALIZACION.nombreCorto;
  document.getElementById("full-name").textContent = PERSONALIZACION.nombreCompleto;
  document.getElementById("hero-lead").textContent = PERSONALIZACION.subtituloHero;
  document.getElementById("letter-greeting").textContent = PERSONALIZACION.cartaSaludo;
  document.getElementById("letter-closing").textContent = PERSONALIZACION.cartaDespedida;
  document.getElementById("letter-signature").textContent = PERSONALIZACION.cartaFirma;
  document.getElementById("voucher-text").textContent = PERSONALIZACION.valeTexto;

  // Renderizar ramo de rosas
  const rosesRow = document.getElementById("roses-row");
  const roseNoteBox = document.getElementById("rose-note-box");
  rosesRow.innerHTML = "";

  PERSONALIZACION.rosas.forEach((rosa, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "rose-btn";
    btn.setAttribute("aria-label", `Rosa ${index + 1}: ${rosa.titulo}`);
    btn.innerHTML = `
      <span class="rose-icon" aria-hidden="true">🌹</span>
      <span class="rose-num">Rosa ${index + 1}</span>
    `;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rose-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      roseNoteBox.innerHTML = `
        <div class="rose-note-active">
          <strong>🌸 ${rosa.titulo}</strong>
          <span>${rosa.mensaje}</span>
        </div>
      `;
    });
    rosesRow.appendChild(btn);
  });

  // Renderizar carta
  const letterBody = document.getElementById("letter-body");
  letterBody.innerHTML = "";
  PERSONALIZACION.cartaParrafos.forEach((texto) => {
    const p = document.createElement("p");
    p.textContent = texto;
    letterBody.appendChild(p);
  });

  // Renderizar tarjetas giratorias
  const cardsGrid = document.getElementById("cards-grid");
  cardsGrid.innerHTML = "";
  PERSONALIZACION.tarjetas.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flip-card";
    btn.setAttribute("aria-label", `${item.titulo}: ${item.mensaje}`);
    btn.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <div class="card-emoji" aria-hidden="true">${item.emoji}</div>
          <h3>${item.titulo}</h3>
          <span>${item.pista}</span>
        </div>
        <div class="flip-face flip-back">
          <p>${item.mensaje}</p>
        </div>
      </div>
    `;
    btn.addEventListener("click", () => {
      btn.classList.toggle("flipped");
    });
    cardsGrid.appendChild(btn);
  });
}

// ============================================================================
// FONDO DE PÉTALOS ROSAS SUAVES Y DESTELLOS
// ============================================================================
function iniciarFondoPetalos() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let petalos = [];

  function redimensionar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cantidad = Math.min(48, Math.floor((canvas.width * canvas.height) / 26000));
    petalos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      tam: Math.random() * 6 + 5,
      velY: Math.random() * 0.65 + 0.35,
      velX: (Math.random() - 0.5) * 0.45,
      rot: Math.random() * Math.PI * 2,
      velRot: (Math.random() - 0.5) * 0.02,
      oscilacion: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.38 + 0.2,
      color: Math.random() > 0.45 ? "244, 166, 189" : "250, 206, 220"
    }));
  }

  function animar(tiempo) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of petalos) {
      p.y += p.velY;
      p.x += p.velX + Math.sin(tiempo * 0.0012 + p.oscilacion) * 0.35;
      p.rot += p.velRot;

      if (p.y > canvas.height + 16) {
        p.y = -16;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width + 16) p.x = -16;
      if (p.x < -16) p.x = canvas.width + 16;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.tam, p.tam * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animar);
  }

  window.addEventListener("resize", redimensionar);
  redimensionar();
  requestAnimationFrame(animar);
}

// ============================================================================
// CONFETI ROMÁNTICO (ROSA, PERLADO Y DORADO)
// ============================================================================
const Confeti = (() => {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particulas = [];
  let animando = false;

  const colores = ["#f4a7be", "#e37e9b", "#f7d4b2", "#ffffff", "#f9c6d6", "#d9849e"];

  function redimensionar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", redimensionar);
  redimensionar();

  function lanzar(cantidad = 110) {
    for (let i = 0; i < cantidad; i++) {
      particulas.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 11,
        vy: Math.random() * -11 - 3,
        w: Math.random() * 8 + 5,
        h: Math.random() * 5 + 3,
        color: colores[Math.floor(Math.random() * colores.length)],
        rotacion: Math.random() * Math.PI * 2,
        velRot: (Math.random() - 0.5) * 0.2,
        vida: 1
      });
    }
    if (!animando) {
      animando = true;
      requestAnimationFrame(loop);
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particulas = particulas.filter((p) => p.vida > 0 && p.y < canvas.height + 30);

    for (const p of particulas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rotacion += p.velRot;
      p.vida -= 0.0055;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.vida);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotacion);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (particulas.length > 0) {
      requestAnimationFrame(loop);
    } else {
      animando = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  return { lanzar };
})();

// ============================================================================
// INTERACCIONES PRINCIPALES
// ============================================================================
const YOUTUBE_URL_AUTOPLAY = "https://www.youtube.com/embed/rcRX1ma5Zh4?autoplay=1&rel=0";
const YOUTUBE_URL_MANUAL = "https://www.youtube.com/embed/rcRX1ma5Zh4?rel=0";

function iniciarInteracciones() {
  const introScreen = document.getElementById("intro-screen");
  const openBtn = document.getElementById("open-envelope-btn");
  const envelope = document.getElementById("envelope");
  const celebrationContent = document.getElementById("celebration-content");
  const musicBtn = document.getElementById("music-toggle");
  const youtubeIframe = document.getElementById("youtube-iframe");
  const youtubeWrap = document.getElementById("youtube-wrap");
  const spotifyWrap = document.getElementById("spotify-wrap");
  const tabYoutube = document.getElementById("tab-youtube");
  const tabSpotify = document.getElementById("tab-spotify");

  let yaAbierto = false;
  openBtn.addEventListener("click", () => {
    if (yaAbierto) return;
    yaAbierto = true;
    envelope.classList.add("open");
    musicBtn.classList.remove("hidden");

    Confeti.lanzar(100);

    setTimeout(() => {
      introScreen.classList.add("fade-out");
    }, 700);

    setTimeout(() => {
      introScreen.classList.add("hidden");
      celebrationContent.classList.remove("hidden");
      youtubeIframe.src = YOUTUBE_URL_AUTOPLAY;
      observarSecciones();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1350);
  });

  tabYoutube.addEventListener("click", () => {
    tabYoutube.classList.add("active");
    tabSpotify.classList.remove("active");
    youtubeWrap.classList.remove("hidden");
    spotifyWrap.classList.add("hidden");
    if (!youtubeIframe.src) {
      youtubeIframe.src = YOUTUBE_URL_MANUAL;
    }
  });

  tabSpotify.addEventListener("click", () => {
    tabSpotify.classList.add("active");
    tabYoutube.classList.remove("active");
    spotifyWrap.classList.remove("hidden");
    youtubeWrap.classList.add("hidden");
    youtubeIframe.src = "";
  });

  const cakeStage = document.getElementById("cake-stage");
  const blowBtn = document.getElementById("blow-candle-btn");
  const candleFlame = document.getElementById("candle-flame");
  const candleGlow = document.getElementById("candle-glow");
  const candleSmoke = document.getElementById("candle-smoke");
  const wishMessage = document.getElementById("wish-message");
  let velaApagada = false;

  function apagarVela() {
    if (velaApagada) return;
    velaApagada = true;
    candleFlame.classList.add("out");
    candleGlow.classList.add("out");
    candleSmoke.classList.remove("hidden");
    wishMessage.classList.remove("hidden");
    blowBtn.disabled = true;
    blowBtn.textContent = "🌸 ¡Deseo pedido!";
    Confeti.lanzar(140);
  }

  blowBtn.addEventListener("click", apagarVela);
  cakeStage.addEventListener("click", apagarVela);
  cakeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      apagarVela();
    }
  });

  const acceptVoucherBtn = document.getElementById("accept-voucher-btn");
  const voucherMsg = document.getElementById("voucher-accepted-msg");
  acceptVoucherBtn.addEventListener("click", () => {
    acceptVoucherBtn.disabled = true;
    acceptVoucherBtn.textContent = "💖 Invitación aceptada";
    voucherMsg.classList.remove("hidden");
    Confeti.lanzar(95);
  });
}

function observarSecciones() {
  const elementos = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elementos.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  cargarTextos();
  iniciarFondoPetalos();
  iniciarInteracciones();
});
