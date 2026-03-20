const buscaInput = document.getElementById('buscaInput');
const buscarBtn = document.getElementById('buscarBtn');
const resultado = document.getElementById('resultado');

const API_KEY = 'c513b1cd7dc86bd57797c89ae9b0eee2';

buscarBtn.addEventListener('click', () => {
  const termo = buscaInput.value.trim();
  if (!termo) return alert('Digite o nome de um filme ou série!');

  resultado.innerHTML = '<p>Carregando...</p>';

  // Busca filmes
  fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(termo)}`)
    .then(res => res.json())
    .then(data => {
      if (data.results.length > 0) {
        mostrarResultados(data.results, 'movie');
      } else {
        resultado.innerHTML = '<p>Nenhum filme encontrado.</p>';
      }
    })
    .catch(err => {
      resultado.innerHTML = `<p>Erro ao buscar: ${err}</p>`;
    });

  // Opcional: busca séries também
  fetch(`https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(termo)}`)
    .then(res => res.json())
    .then(data => {
      if (data.results.length > 0) {
        mostrarResultados(data.results, 'tv');
      }
    });
});

function mostrarResultados(itens, tipo) {
  // Se quiser, pode limpar antes de adicionar: resultado.innerHTML = '';
  itens.forEach(f => {
    const card = document.createElement('div');
    card.className = 'card';

    const poster = f.poster_path ? `https://image.tmdb.org/t/p/w500${f.poster_path}` : 'imagens/poster-placeholder.png';
    const titulo = tipo === 'movie' ? f.title : f.name;
    const ano = tipo === 'movie' ? f.release_date?.slice(0,4) : f.first_air_date?.slice(0,4);

    card.innerHTML = `
      <img src="${poster}" alt="${titulo}">
      <div class="card-content">
        <h3>${titulo}</h3>
        <p>Ano: ${ano || 'Desconhecido'}</p>
        <p>Tipo: ${tipo === 'movie' ? 'Filme' : 'Série'}</p>
      </div>
    `;

    resultado.appendChild(card);
  });
}