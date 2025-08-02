"use client";

import { useState, useRef, type FormEvent } from 'react';
import Image from 'next/image';
import { Camera, Loader2, Salad } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateRecipeFromText, generateRecipeFromImage } from '@/app/actions';
import type { Recipe } from '@/lib/types';

interface IngredientInputProps {
  onRecipesGenerated: (recipes: Recipe[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
}

export function IngredientInput({ onRecipesGenerated, setIsLoading, isLoading }: IngredientInputProps) {
  const { toast } = useToast();
  const [textInput, setTextInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent, source: 'text' | 'image') => {
    e.preventDefault();
    setIsLoading(true);

    let result;
    if (source === 'text') {
      result = await generateRecipeFromText(textInput);
    } else {
      if (!imageDataUri) {
        toast({
          title: 'Error',
          description: 'Please upload an image.',
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }
      result = await generateRecipeFromImage(imageDataUri);
    }

    if (result && 'error' in result) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
      onRecipesGenerated([]);
    } else if (result) {
      onRecipesGenerated(result);
    }
    
    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-2 border-primary/20">
      <CardContent className="p-2 sm:p-6">
        <Tabs defaultValue="text">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text"><Salad className="mr-2 h-5 w-5" />From Text</TabsTrigger>
            <TabsTrigger value="image"><Camera className="mr-2 h-5 w-5" />From Image</TabsTrigger>
          </TabsList>
          <TabsContent value="text" className="mt-4">
            <form onSubmit={(e) => handleSubmit(e, 'text')} className="space-y-4">
              <Textarea
                placeholder="e.g., 2 tomatoes, 1 onion, some garlic"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={4}
                disabled={isLoading}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Salad className="mr-2" />}
                Generate Recipes
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="image" className="mt-4">
            <form onSubmit={(e) => handleSubmit(e, 'image')} className="space-y-4">
              <div
                className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 text-center cursor-pointer hover:bg-accent/20 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  disabled={isLoading}
                />
                {imagePreview ? (
                  <div className="relative w-full h-48">
                    <Image
                      src={imagePreview}
                      alt="Ingredients preview"
                      fill
                      style={{objectFit:"contain"}}
                      className="rounded-md"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Camera className="h-10 w-10" />
                    <span>Click to upload an image of your ingredients</span>
                  </div>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={isLoading || !imageDataUri}>
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Salad className="mr-2" />}
                Generate Recipes
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
