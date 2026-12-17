const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,
  );

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  return data.results;
}

export async function getMovieDetails(id) {
  const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  const data = await response.json();
  return data;
}

export async function getTrendingMovies() {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  );

  const data = await response.json();
  return data.results;
}

export async function getUpcomingMovies() {
  const day = 24 * 60 * 60 * 1000;
  const from = new Date(Date.now() + day).toISOString().slice(0, 10);
  const to = new Date(Date.now() + 182 * day).toISOString().slice(0, 10);
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&primary_release_date.gte=${from}&primary_release_date.lte=${to}&sort_by=popularity.desc&include_adult=false&with_release_type=2|3`,
  );
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  const data = await response.json();
  return data.results || [];
}

export async function getMoviesByGenre(genreId, extraParams = {}) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    with_genres: String(genreId),
    sort_by: "popularity.desc",
    include_adult: "false",
    "vote_count.gte": "50",
    ...extraParams,
  });
  const response = await fetch(`${BASE_URL}/discover/movie?${params}`);
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }
  const data = await response.json();
  return data.results;
}
