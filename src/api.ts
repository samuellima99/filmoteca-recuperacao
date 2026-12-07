import { MOCK_FILMS } from "./mock";

// true  = uses the data saved in mock.ts (works without internet)
// false = uses the real Studio Ghibli API
export const USE_MOCK = true;

const BASE_URL = "https://ghibliapi.vercel.app";

export type Movie = {
  id: string;
  title: string;
  originalTitle: string;
  romanisedTitle: string;
  description: string;
  director: string;
  producer: string;
  year: number;
  runningTime: number;
  score: number;
  image: string;
  banner: string;
};

export type FavoriteMovie = Movie & {
  watched: boolean;
};

// Only the parts of the API JSON that the app uses.
// Full example: https://ghibliapi.vercel.app/films
export type ApiFilm = {
  id: string;
  title: string;
  original_title: string;
  original_title_romanised: string;
  image: string;
  movie_banner: string;
  description: string;
  director: string;
  producer: string;
  release_date: string;
  running_time: string;
  rt_score: string;
};

export function toMovie(data: ApiFilm): Movie {
  return {
    id: data.id,
    title: data.title,
    originalTitle: data.original_title,
    romanisedTitle: data.original_title_romanised,
    description: data.description,
    director: data.director,
    producer: data.producer,
    year: Number(data.release_date),
    runningTime: Number(data.running_time),
    score: Number(data.rt_score),
    image: data.image,
    banner: data.movie_banner,
  };
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// API answers already downloaded: each one is downloaded only once.
let downloadedList: ApiFilm[] | null = null;
const downloaded: Record<string, ApiFilm> = {};

async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, { cache: "force-cache" });
  if (response.status === 404) {
    throw new Error("Filme não encontrado.");
  }
  if (!response.ok) {
    throw new Error(`Erro ao acessar a API (código ${response.status}).`);
  }
  return response.json();
}

async function fetchApiFilms(): Promise<ApiFilm[]> {
  if (USE_MOCK) {
    await wait(300);
    return MOCK_FILMS;
  }

  if (!downloadedList) {
    downloadedList = await fetchApi<ApiFilm[]>("/films");
  }
  return downloadedList;
}

async function fetchApiFilm(id: string): Promise<ApiFilm> {
  if (USE_MOCK) {
    await wait(300);
    const film = MOCK_FILMS.find((item) => item.id === id);
    if (!film) {
      throw new Error("Filme não encontrado.");
    }
    return film;
  }

  if (!downloaded[id]) {
    downloaded[id] = await fetchApi<ApiFilm>(`/films/${id}`);
  }
  return downloaded[id];
}

export async function fetchMovies(): Promise<Movie[]> {
  const data = await fetchApiFilms();
  return data.map((item) => toMovie(item));
}

export async function fetchMovie(id: string): Promise<Movie> {
  const data = await fetchApiFilm(id);
  return toMovie(data);
}
