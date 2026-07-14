const albums = [
  {
    id: 'maria-joao',
    title: 'Maria & João',
    date: '12/03/2025',
    cover: 'https://images.unsplash.com/photo-1508087620916-3f6f9e6b3b1b?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1508087620916-3f6f9e6b3b1b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'Cerimônia íntima na igreja e recepção no espaço Jardim.'
  },
  {
    id: 'ana-rafael',
    title: 'Ana & Rafael',
    date: '21/11/2024',
    cover: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'Casamento ao ar livre com cerimônia ao pôr do sol.'
  },
  {
    id: 'beatriz-luiz',
    title: 'Beatriz & Luiz',
    date: '05/06/2023',
    cover: 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1000&q=80',
    photos: [
      'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'Celebração clássica com recepção elegante.'
  }
];

const albumsContainer = document.getElementById('albums');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const thumbs = document.getElementById('thumbs');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const closeBtn = document.getElementById('close');

let currentAlbum = null;
let currentIndex = 0;

function renderAlbums() {
  albums.forEach(album => {
    const card = document.createElement('article');
    card.className = 'album-card';
    card.innerHTML = `
      <div class="album-cover"><img src="${album.cover}" alt="Capa ${album.title}"></div>
      <div class="album-meta">
        <div>
          <h3 class="album-title">${album.title}</h3>
          <div class="album-sub">${album.date} • ${album.description}</div>
        </div>
        <div class="album-actions">
          <a href="#" data-id="${album.id}" class="open-album">Ver álbum</a>
        </div>
      </div>
    `;
    albumsContainer.appendChild(card);
  });
}

function openAlbum(id) {
  const album = albums.find(a => a.id === id);
  if (!album) return;
  currentAlbum = album;
  currentIndex = 0;
  updateLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeAlbum() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function updateLightbox() {
  if (!currentAlbum) return;
  lightboxImg.src = currentAlbum.photos[currentIndex];
  lightboxTitle.textContent = currentAlbum.title;
  lightboxDesc.textContent = currentAlbum.description;
  renderThumbs();
}

function renderThumbs() {
  thumbs.innerHTML = '';
  currentAlbum.photos.forEach((p, i) => {
    const img = document.createElement('img');
    img.src = p;
    img.style.width = '100%';
    img.style.marginBottom = '0.5rem';
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => { currentIndex = i; updateLightbox(); });
    thumbs.appendChild(img);
  });
}

function next() {
  if (!currentAlbum) return;
  currentIndex = (currentIndex + 1) % currentAlbum.photos.length;
  updateLightbox();
}
function prev() {
  if (!currentAlbum) return;
  currentIndex = (currentIndex - 1 + currentAlbum.photos.length) % currentAlbum.photos.length;
  updateLightbox();
}

// events
albumsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.open-album');
  if (!btn) return;
  e.preventDefault();
  openAlbum(btn.dataset.id);
});

closeBtn.addEventListener('click', closeAlbum);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

// keyboard
window.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'Escape') closeAlbum();
  }
});

// init
renderAlbums();
