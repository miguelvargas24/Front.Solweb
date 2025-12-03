import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, shareReplay } from 'rxjs/operators';
import { FoodItem } from '../models/food-item';

@Injectable({
  providedIn: 'root'
})
export class FoodItemService {
  private apiUrl = 'http://localhost:8080/api/food-items';
  private foodItemsCache$: Observable<FoodItem[]> | null = null;

  constructor(private http: HttpClient) {}

  getAll(): Observable<FoodItem[]> {
    if (!this.foodItemsCache$) {
      this.foodItemsCache$ = this.http.get<FoodItem[]>(this.apiUrl).pipe(
        shareReplay(1)
      );
    }
    return this.foodItemsCache$;
  }

  getAllPaginated(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/paginated?page=${page}&size=${size}`);
  }

  getById(id: number): Observable<FoodItem> {
    return this.http.get<FoodItem>(`${this.apiUrl}/${id}`);
  }

  create(foodItem: FoodItem): Observable<FoodItem> {
    return this.http.post<FoodItem>(this.apiUrl, foodItem).pipe(
      tap(() => this.clearCache())
    );
  }

  update(id: number, foodItem: FoodItem): Observable<FoodItem> {
    return this.http.put<FoodItem>(`${this.apiUrl}/${id}`, foodItem).pipe(
      tap(() => this.clearCache())
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.clearCache())
    );
  }

  search(name: string, page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/search?name=${name}&page=${page}&size=${size}`);
  }

  // Limpiar caché cuando se modifiquen datos
  private clearCache(): void {
    this.foodItemsCache$ = null;
  }

  // Método público para forzar recarga
  refreshCache(): void {
    this.clearCache();
  }
}
