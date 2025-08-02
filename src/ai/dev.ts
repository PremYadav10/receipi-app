import { config } from 'dotenv';
config();

import '@/ai/flows/identify-ingredients-from-text.ts';
import '@/ai/flows/generate-recipe-from-ingredients.ts';
import '@/ai/flows/identify-ingredients-from-image.ts';