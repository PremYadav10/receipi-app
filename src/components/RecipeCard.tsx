"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Heart, Timer, Leaf, Drumstick, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Recipe } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { cn } from '@/lib/utils';

interface RecipeCardProps {
  recipe: Recipe;
  onViewRecipe: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, onViewRecipe }: RecipeCardProps) {
  const { addFavorite, removeFavorite, isFavorite, isLoaded } = useFavorites();
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      setIsFav(isFavorite(recipe.id));
    }
  }, [isLoaded, isFavorite, recipe.id, favorites]);
  
  const { favorites } = useFavorites();

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFav) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
    setIsFav(!isFav);
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative">
          <Image 
            src="https://placehold.co/600x400.png"
            data-ai-hint="recipe food"
            alt={recipe.recipeName}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
          />
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-background/70 rounded-full hover:bg-background" onClick={toggleFavorite}>
            <Heart className={cn("w-6 h-6", isFav ? "fill-primary text-primary" : "text-muted-foreground")} />
          </Button>
        </div>
        <div className="p-6 pb-0">
          <CardTitle className="font-headline text-2xl">{recipe.recipeName}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="flex items-center gap-1">
                <Timer size={16} />
                {recipe.estimatedPrepTime}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
                {recipe.suitableForVegetarianDiet ? <Leaf size={16} /> : <Drumstick size={16} />}
                {recipe.suitableForVegetarianDiet ? 'Vegetarian' : 'Contains Meat'}
            </Badge>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button onClick={() => onViewRecipe(recipe)} className="w-full">
          View Recipe <ArrowRight className="ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
