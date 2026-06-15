import { defineStore } from 'pinia';
import type { Spot } from '../models/spot';
import { SpotCategory } from '../constants/spot';
import { spotApi } from '../api/spotApi';
import { STORAGE_KEYS } from '../constants/storageVersion';
import { loadLocal, saveLocal } from '../utils/storage';

export const useSpotStore = defineStore('spot', {
  state: () => ({
    spots: spotApi.list() as Spot[],
    keyword: '',
    category: 'all' as SpotCategory | 'all',
    favorites: loadLocal<string[]>(STORAGE_KEYS.favorites, []),
  }),
  getters: {
    filteredSpots: (state) => state.spots.filter((spot) => {
      const matchKeyword = !state.keyword || spot.name.includes(state.keyword) || spot.tags.some((tag) => tag.includes(state.keyword));
      const matchCategory = state.category === 'all' || spot.category === state.category;
      return matchKeyword && matchCategory;
    }),
    favoriteSpots: (state) => state.spots.filter((spot) => state.favorites.includes(spot.id)),
    isFavorite: (state) => (id: string) => state.favorites.includes(id),
  },
  actions: {
    toggleFavorite(id: string) {
      this.favorites = this.favorites.includes(id) ? this.favorites.filter((item) => item !== id) : [...this.favorites, id];
      saveLocal(STORAGE_KEYS.favorites, this.favorites);
    },
    removeFavorite(id: string) {
      this.favorites = this.favorites.filter((item) => item !== id);
      saveLocal(STORAGE_KEYS.favorites, this.favorites);
    },
  },
});
