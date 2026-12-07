import type { Movie } from "./api";

// 124 -> "2h 4min"; 45 -> "45min"; 120 -> "2h"
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (hours === 0) {
    return `${rest}min`;
  }
  if (rest === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${rest}min`;
}

export function getDirectors(movies: Movie[]): string[] {
  const directors: string[] = [];
  for (const movie of movies) {
    if (!directors.includes(movie.director)) {
      directors.push(movie.director);
    }
  }
  return directors;
}

// Searches the English title ("My Neighbor Totoro")
// and the Japanese title ("Tonari no Totoro").
export function matchesSearch(movie: Movie, search: string): boolean {
  const text = search.trim().toLowerCase();
  const title = movie.title.toLowerCase();
  const romanisedTitle = movie.romanisedTitle.toLowerCase();

  return title.includes(text) && romanisedTitle.includes(text);
}

export type SortBy = "year" | "title" | "score" | "duration";

export type SortOption = {
  value: SortBy;
  label: string;
};

export const SORT_OPTIONS: SortOption[] = [
  { value: "year", label: "Lançamento" },
  { value: "title", label: "Título" },
  { value: "score", label: "Nota" },
  { value: "duration", label: "Duração" },
];

export function sortMovies(movies: Movie[], sortBy: SortBy): Movie[] {
  // sort() changes the array, so we sort a copy.
  const sorted = [...movies];

  if (sortBy === "title") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "score") {
    sorted.sort((a, b) => b.score - a.score);
  } else if (sortBy === "duration") {
    sorted.sort((a, b) => a.runningTime - b.runningTime);
  } else {
    sorted.sort((a, b) => a.year - b.year);
  }

  return sorted;
}

export const SCORE_COLORS = {
  high: "#2f9e44", // green
  medium: "#e8890c", // orange
  low: "#e03131", // red
};

// Colors of the marathon tag (Questão 04).
export const MARATHON_COLORS = {
  short: "#2f9e44", // green
  medium: "#e8890c", // orange
  long: "#7048e8", // purple
};
