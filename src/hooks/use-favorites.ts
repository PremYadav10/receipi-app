"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Recipe } from '@/lib/types';

const FAVORITES_KEY = 'culinary-ai-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites from local storage", error);
    }
    setIsLoaded(true);
  }, []);

  const saveFavorites = useCallback((newFavorites: Recipe[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error("Failed to save favorites to local storage", error);
    }
  }, []);

  const addFavorite = useCallback((recipe: Recipe) => {
    const newFavorites = [...favorites, recipe];
    saveFavorites(newFavorites);
  }, [favorites, saveFavorites]);

  const removeFavorite = useCallback((recipeId: string) => {
    const newFavorites = favorites.filter(fav => fav.id !== recipeId);
    saveFavorites(newFavorites);
  }, [favorites, saveFavorites]);

  const isFavorite = useCallback((recipeId: string) => {
    return favorites.some(fav => fav.id === recipeId);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, isFavorite, isLoaded };
}
