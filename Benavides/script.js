// ==========================================
// PERSONALIZA TUS 10 FOTOS AQUÍ
// ==========================================
const recuerdos = [
  {
    imagen: "Foto1.jpeg",
    titulo: "El día que todo comenzó",
    fecha: "Nuestro primer encuentro",
    descripcion: "Todavía recuerdo los nervios y la sonrisa con la que me recibiste. Ahí empezó mi historia favorita."
  },
  {
    imagen: "Foto2.jpeg",
    titulo: "Nuestra primera aventura",
    fecha: "Viaje inolvidable",
    descripcion: "Contigo cualquier destino se convierte en el mejor lugar del mundo."
  },
  {
    imagen: "Foto3.jpeg",
    titulo: "Detalles con amor",
    fecha: "Un día cualquiera",
    descripcion: "Tu risa es mi sonido favorito en todo el universo."
  },
  {
    imagen: "Foto4.jpeg",
    titulo: "Celebrando juntos",
    fecha: "Fecha especial",
    descripcion: "Brindando por todo lo que hemos logrado y por lo que nos falta vivir."
  },
  {
    imagen: "Foto5.jpeg",
    titulo: "Atardecer contigo",
    fecha: "Momento mágico",
    descripcion: "Mirarte a los ojos siempre me recuerda lo afortunado que soy."
  },
  {
    imagen: "Foto6.jpeg",
    titulo: "Complicidad total",
    fecha: "Siempre juntos",
    descripcion: "No necesitamos palabras para entendernos; bastan nuestras miradas."
  },
  {
    imagen: "Foto7.jpeg",
    titulo: "Mi lugar seguro",
    fecha: "Abrazos eternos",
    descripcion: "En tus brazos encuentro la paz que no existe en ningún otro sitio."
  },
  {
    imagen: "Foto8.jpeg",
    titulo: "Nuestro gran paso",
    fecha: "Un recuerdo eterno",
    descripcion: "El día que confirmamos que queremos caminar de la mano para siempre."
  },
  {
    imagen: "Foto9.jpeg",
    titulo: "Uno de los muchos sueños por cumplir",
    fecha: "Día a día",
    descripcion: "Amo que estes presente en mis logros."
  },
  {
    imagen: "Foto10.jpeg",
    titulo: "Por toda una vida",
    fecha: "Hoy y siempre",
    descripcion: "Este es apenas el comienzo de los mejores capítulos de nuestra vida. ¡Te amo!"
  }
];

// ==========================================
// LÓGICA DE LA PÁGINA (No necesitas modificar)
// ==========================================
let currentIndex = 0;
let slideshowInterval = null;
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

// Renderizar las 10 tarjetas en el carrusel
const carousel = document.getElementById("photo-carousel");
recuerdos.forEach((item, index) => {
  const card = document.createElement("div");
  card.className = "card";
  card.onclick = () => openPhoto(index);
  card.innerHTML = `
    <div class="rank-number">${index + 1}</div>
    <div class="card-poster">
      <img src="${item.imagen}" alt="${item.titulo}">
      <div class="card-caption">${item.titulo}</div>
    </div>
  `;
  carousel.appendChild(card);
});

// Entrar desde la pantalla de perfil e iniciar música
function enterSite() {
  document.getElementById("profile-screen").classList.add("hidden");
  document.getElementById("main-content").classList.remove("hidden");
  playMusic();
}

// Control de música
function playMusic() {
  music.play().then(() => {
    musicBtn.textContent = "⏸ Pausar Canción";
  }).catch(() => {
    musicBtn.textContent = "🎵 Reproducir Canción";
  });
}

function toggleMusic() {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Reproducir Canción";
  }
}

// Abrir foto en modal
function openPhoto(index) {
  currentIndex = index;
  const item = recuerdos[index];
  document.getElementById("modal-img").src = item.imagen;
  document.getElementById("modal-episode").textContent = `EPISODIO ${index + 1} DE 10`;
  document.getElementById("modal-title").textContent = item.titulo;
  document.getElementById("modal-date").textContent = item.fecha;
  document.getElementById("modal-desc").textContent = item.descripcion;
  document.getElementById("photo-modal").classList.remove("hidden");
}

function nextPhoto() {
  currentIndex = (currentIndex + 1) % recuerdos.length;
  openPhoto(currentIndex);
}

function prevPhoto() {
  currentIndex = (currentIndex - 1 + recuerdos.length) % recuerdos.length;
  openPhoto(currentIndex);
}

function forceCloseModal() {
  document.getElementById("photo-modal").classList.add("hidden");
  clearInterval(slideshowInterval);
}

function closeModal(e) {
  if (e.target.id === "photo-modal") forceCloseModal();
}

// Presentación automática (Botón Reproducir Historia)
function startSlideshow() {
  playMusic();
  openPhoto(0);
  clearInterval(slideshowInterval);
  slideshowInterval = setInterval(() => {
    nextPhoto();
  }, 4500); // Cambia de foto cada 4.5 segundos
}

// Carta de amor
function openLetter() {
  document.getElementById("letter-modal").classList.remove("hidden");
}

function forceCloseLetter() {
  document.getElementById("letter-modal").classList.add("hidden");
}

function closeLetter(e) {
  if (e.target.id === "letter-modal") forceCloseLetter();
}