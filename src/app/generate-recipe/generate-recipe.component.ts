import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RecipeService, RecipeRequest, RecipeResponse } from '../recipe-service';

@Component({
  selector: 'app-generate-recipe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './generate-recipe.component.html',
  styleUrls: ['./generate-recipe.component.css']
})
export class GenerateRecipeComponent {
  ingredients = '';
  objectif = '';
  temps_max: number | null = null;
  result: WritableSignal<RecipeResponse | null> = signal(null);
  error: WritableSignal<string | null> = signal(null);
  loading: WritableSignal<boolean> = signal(false);

  constructor(private recipeService: RecipeService) {}

  onGenerate() {
    this.loading.set(true);
    this.result.set(null);
    this.error.set(null);

    const data: RecipeRequest = {
      ingredients: this.ingredients.split(',').map(i => i.trim()).filter(i => i),
      objectif: this.objectif,
      temps_max: this.temps_max
    };

    this.recipeService.generateRecipe(data).subscribe({
      next: (res: RecipeResponse) => {
        this.result.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur lors de la génération de la recette.');
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}

