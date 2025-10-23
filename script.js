const cards = document.querySelectorAll('.card');
const btnAlbum1 = document.getElementById('btn-album1');
const btnAlbum2 = document.getElementById('btn-album2');
const album1 = document.getElementById('album1');
const album2 = document.getElementById('album2');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const isActive = card.classList.contains('active');

    cards.forEach(c => c.classList.remove('active'));

    if (!isActive) {
      card.classList.add('active');
    }
  });
});

btnAlbum1.addEventListener('click', () => {
  album1.classList.remove('hidden');
  album2.classList.add('hidden');
  btnAlbum1.classList.add('active');
  btnAlbum2.classList.remove('active');
});

btnAlbum2.addEventListener('click', () => {
  album2.classList.remove('hidden');
  album1.classList.add('hidden');
  btnAlbum2.classList.add('active');
  btnAlbum1.classList.remove('active');
});
