import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface RecipeRequest {
  ingredients: string[];
  objectif: string;
  temps_max: number | null;
}

// NOTE: Il est conseillé de définir cette interface pour qu'elle corresponde à la réponse réelle de votre backend.
export interface RecipeResponse {
  titre: string;
  temps: string;
  ingredients: string[];
  etapes: string[];
  justification: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'http://127.0.0.1:8000/generate_simple'; // ton backend FastAPI

  constructor(private http: HttpClient) {}

  generateRecipe(data: RecipeRequest): Observable<RecipeResponse> {
    return this.http.post<RecipeResponse>(this.apiUrl, data);
  }
}
