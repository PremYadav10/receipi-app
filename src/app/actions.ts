'use server';

import { identifyIngredientsFromText } from '@/ai/flows/identify-ingredients-from-text';
import { identifyIngredientsFromImage } from '@/ai/flows/identify-ingredients-from-image';
import { generateRecipeFromIngredients } from '@/ai/flows/generate-recipe-from-ingredients';
import type { Recipe } from '@/lib/types';

export async function generateRecipeFromText(text: string): Promise<Recipe[] | { error: string }> {
  try {
    if (!text.trim()) {
      return { error: 'Please provide some ingredients.' };
    }
    const { ingredients } = await identifyIngredientsFromText({ text });
    if (!ingredients || ingredients.length === 0) {
      return { error: 'Could not identify any ingredients from the text provided.' };
    }
    const recipe = await generateRecipeFromIngredients({ ingredients: ingredients.join(', ') });
    return [{ ...recipe, id: crypto.randomUUID() }];
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate recipe. Please try again.' };
  }
}

export async function generateRecipeFromImage(photoDataUri: string): Promise<Recipe[] | { error: string }> {
  try {
    const { ingredients } = await identifyIngredientsFromImage({ photoDataUri });
    if (!ingredients || ingredients.length === 0) {
      return { error: 'Could not identify any ingredients from the image. Please try a different image.' };
    }
    const recipe = await generateRecipeFromIngredients({ ingredients: ingredients.join(', ') });
    return [{ ...recipe, id: crypto.randomUUID() }];
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate recipe from image. Please try again.' };
  }
}
