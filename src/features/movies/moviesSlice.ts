import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY = "b24bdd26";

export const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async (query: string) => {
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    );
    return res.data.Search || [];
  }
);

export const fetchMovieDetails = createAsyncThunk(
  "movies/fetchMovieDetails",
  async (imdbID: string) => {
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`
    );
    return res.data;
  }
);

interface MovieState {
  movies: any[];
  status: "idle" | "loading" | "failed";
  favorites: any[];
  selectedMovie: any | null;
  detailsStatus: "idle" | "loading" | "failed";
}

function loadFavoritesFromStorage(): any[] {
  try {
    const raw = localStorage.getItem("favorites");
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load favorites from localStorage", e);
    return [];
  }
}

const initialState: MovieState = {
  movies: [],
  status: "idle",
  favorites: typeof window !== "undefined" ? loadFavoritesFromStorage() : [],
  selectedMovie: null,
  detailsStatus: "idle",
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<any>) {
      const movie = action.payload;
      const exists = state.favorites.find((m) => m.imdbID === movie.imdbID);
      if (exists) {
        state.favorites = state.favorites.filter((m) => m.imdbID !== movie.imdbID);
      } else {
        // store a small representation of the movie
        state.favorites.push({
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Poster: movie.Poster,
        });
      }

      try {
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
      } catch (e) {
        console.warn("Failed to save favorites to localStorage", e);
      }
    },
    clearSelectedMovie(state) {
      state.selectedMovie = null;
      state.detailsStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = "idle";
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(fetchMovieDetails.pending, (state) => {
        state.detailsStatus = "loading";
        state.selectedMovie = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.detailsStatus = "idle";
        state.selectedMovie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state) => {
        state.detailsStatus = "failed";
        state.selectedMovie = null;
      });
  },
});

export const { toggleFavorite, clearSelectedMovie } = moviesSlice.actions;

export default moviesSlice.reducer;
