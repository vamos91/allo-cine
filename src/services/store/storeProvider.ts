import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { MovieInterface } from "../../interface/movie";

interface StoreCounterInterface {
  counter: number;
  increment: () => void;
}

export const useStoreCounter = create<StoreCounterInterface>()(
  persist(
    (set) => ({
      counter: 0,
      increment: () => set((state) => ({ counter: state.counter + 1 })),
    }),
    {
      name: "counter storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

interface StoreMovieInterface {
  movieList: MovieInterface[];
  addToFavorite: (movie: MovieInterface) => void;
}

export const useStoreMovie = create<StoreMovieInterface>()(
  persist(
    (set) => ({
      movieList: [],
      addToFavorite: (myMovie) =>
        set((state) => ({ movieList: [...state.movieList, myMovie] })),
    }),
    {
      name: "movie storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
