const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const ENDPOINT =
  "https://api.themoviedb.org/3/movie/popular?api_key=8476a7ab80ad76f0936744df0430e67c&language=en-US&page=1";

const main = async () => {
  try {
    const response = await fetch(ENDPOINT);
    const data = await response.json();
    const movies = data.results;

    const container = document.getElementById("movie-container");
    container.innerHTML = movies
      .map(
        (movie) => `
      <div class="movie-card">
        <img src="${IMAGE_BASE_URL + movie.poster_path}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p class="movie-rating">★ ${movie.vote_average}</p>
      </div>
    `
      )
      .join("");
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
};

main();
