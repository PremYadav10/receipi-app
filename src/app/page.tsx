"use client";

import { useState } from 'react';
import { IngredientInput } from '@/components/IngredientInput';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeDetails } from '@/components/RecipeDetails';
import { Sheet } from '@/components/ui/sheet';
import type { Recipe } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const handleRecipesGenerated = (generatedRecipes: Recipe[]) => {
    setRecipes(generatedRecipes);
  };
  
  const handleViewRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <section className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">What's in your kitchen?</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Tell us what ingredients you have, and our AI chef will whip up a custom recipe for you in seconds.
        </p>
      </section>

      <IngredientInput 
        onRecipesGenerated={handleRecipesGenerated}
        setIsLoading={setIsLoading}
        isLoading={isLoading}
      />
      
      {isLoading && (
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="text-center mb-8">
              <h2 className="text-3xl font-bold font-headline">Generating your delicious recipe...</h2>
              <p className="text-muted-foreground">Our AI chef is thinking hard!</p>
          </div>
          <div className="space-y-4">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      )}

      {recipes.length > 0 && !isLoading && (
        <section className="mt-12">
          <h2 className="text-3xl font-bold font-headline text-center mb-8">Your Custom Recipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 max-w-2xl mx-auto">
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onViewRecipe={handleViewRecipe} />
            ))}
          </div>
        </section>
      )}

      {recipes.length === 0 && !isLoading && (
         <section className="mt-12 text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
            <p>Your generated recipe will appear here.</p>
         </section>
      )}

      <Sheet open={!!selectedRecipe} onOpenChange={(open) => !open && setSelectedRecipe(null)}>
        {selectedRecipe && <RecipeDetails recipe={selectedRecipe} />}
      </Sheet>
    </div>
  );
}
