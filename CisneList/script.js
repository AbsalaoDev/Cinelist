let movies = [
  { title: 'Meu Amigo Totoro', year: 1999, genre: 'Animação', director: 'Hayao Miyazaki', seen: false },
  { title: 'Um Olhar do Paraíso', year: 2007, genre: 'Drama', director: 'Peter Jackson', seen: false }
];

let filter = 'watch';

function render() {
  const list = document.getElementById('list');
  list.innerHTML = '';

  movies
    .filter(movie => filter === 'watch' ? !movie.seen : movie.seen)
    .forEach((movie, index) => {
      list.innerHTML += `
        <div class="card">
          <h3>${movie.title} (${movie.year})</h3>
          <p><b>Gênero:</b> ${movie.genre}</p>
          <p><b>Direção:</b> ${movie.director}</p>
          <button class="btn" onclick="toggleSeen(${index})">
            Marcar como ${movie.seen ? 'não assistido' : 'assistido'}
          </button>
        </div>
      `;
    });
}

function toggleSeen(index) {
  movies[index].seen = !movies[index].seen;
  render();
}

function setFilter(type, element) {
  filter = type;
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  element.classList.add('active');
  render();
}

function openModal() {
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

function addMovie() {
  movies.push({
    title: title.value,
    year: year.value,
    genre: genre.value,
    director: director.value,
    seen: false
  });

  closeModal();
  render();
}

render();
