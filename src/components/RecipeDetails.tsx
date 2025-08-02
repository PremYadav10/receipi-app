"use client";

import { useEffect, useState } from 'react';
import { Printer, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Recipe } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { cn } from '@/lib/utils';

interface RecipeDetailsProps {
  recipe: Recipe;
}

export function RecipeDetails({ recipe }: RecipeDetailsProps) {
  const { addFavorite, removeFavorite, isFavorite, isLoaded } = useFavorites();
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if(isLoaded) {
      setIsFav(isFavorite(recipe.id));
    }
  }, [isFavorite, recipe.id, isLoaded]);

  const handlePrint = () => {
    window.print();
  };

  const toggleFavorite = () => {
    const newFavState = !isFav;
    if (newFavState) {
      addFavorite(recipe);
    } else {
      removeFavorite(recipe.id);
    }
    setIsFav(newFavState);
  };

  const instructionsArray = recipe.instructions.split('\n').filter(line => line.trim() !== '');

  return (
    <SheetContent className="w-full sm:max-w-2xl p-0">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .printable-area, .printable-area * { visibility: visible; }
          .printable-area { position: absolute; left: 0; top: 0; width: 100%; padding: 2rem; }
          .no-print { display: none; }
        }
      `}</style>
      <div className="flex flex-col h-full">
        <SheetHeader className="p-6 pr-16">
          <SheetTitle className="text-3xl font-headline">{recipe.recipeName}</SheetTitle>
          <SheetDescription>
            Prep time: {recipe.estimatedPrepTime} | {recipe.suitableForVegetarianDiet ? 'Vegetarian' : 'Not Vegetarian'}
          </SheetDescription>
        </SheetHeader>
        <div className="absolute top-4 right-4 flex gap-2 no-print">
          <Button variant="ghost" size="icon" onClick={toggleFavorite}>
            <Heart className={cn("w-6 h-6 transition-all", isFav ? "fill-primary text-primary" : "text-muted-foreground")} />
          </Button>
          <Button variant="ghost" size="icon" onClick={handlePrint}>
            <Printer className="w-6 h-6 text-muted-foreground" />
          </Button>
        </div>
        <Separator />
        <ScrollArea className="flex-1">
          <div className="p-6 space-y-8 printable-area">
            <div>
              <h3 className="text-xl font-bold font-headline mb-2">Ingredients</h3>
              <p className="text-muted-foreground">This recipe was generated from the ingredients you provided. You may need other pantry staples (e.g. oil, salt, pepper).</p>
            </div>
            <div>
              <h3 className="text-xl font-bold font-headline mb-4">Instructions</h3>
              <div className="space-y-4">
                {instructionsArray.map((step, index) => (
                  <div key={index} className="flex items-start gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500" style={{'--index': index} as React.CSSProperties}>
                    <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold">{index + 1}</div>
                    <p className="pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </SheetContent>
  );
}
