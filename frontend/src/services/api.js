import { API_KEY } from "./env";
load_dotenv
const BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta?.env?.VITE_TMDB_API_KEY || '';

if (!API_KEY) {
  console.warn('VITE_TMDB_API_KEY is not set. Set it in your .env file as VITE_TMDB_API_KEY=your_key');
}

export const getPopularMovies = async () => {
  const params = new URLSearchParams({ api_key: API_KEY });
  const response = await fetch(`${BASE_URL}/movie/popular?${params.toString()}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const params = new URLSearchParams({ api_key: API_KEY, query: query ?? '' });
  const response = await fetch(`${BASE_URL}/search/movie?${params.toString()}`);
    const data = await response.json();
    return data.results;
}