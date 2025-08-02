"use client";

import { useState, useEffect } from 'react';
import { useFavorites } from '@/hooks/use-favorites';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeDetails } from '@/components/RecipeDetails';
import { Sheet } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import type { Recipe } from '@/lib/types';
import { HeartCrack } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const handleViewRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };
  
  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <Skeleton className="h-12 w-1/3 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary mb-8">
        Your Favorite Recipes
      </h1>
      
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onViewRecipe={handleViewRecipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-lg border-2 border-dashed">
            <HeartCrack className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No Favorites Yet</h2>
            <p className="text-muted-foreground">
                You haven't saved any recipes. Go back to the home page to generate some!
            </p>
        </div>
      )}

      <Sheet open={!!selectedRecipe} onOpenChange={(open) => !open && setSelectedRecipe(null)}>
        {selectedRecipe && <RecipeDetails recipe={selectedRecipe} />}
      </Sheet>
    </div>
  );
}
