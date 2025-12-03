import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Inventory } from '../models/inventory';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = 'http://localhost:8080/api/inventory';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(this.apiUrl);
  }

  getActive(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/active?page=${page}&size=${size}`);
  }

  getById(id: number): Observable<Inventory> {
    return this.http.get<Inventory>(`${this.apiUrl}/${id}`);
  }

  getByFoodItem(foodItemId: number): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(`${this.apiUrl}/food-item/${foodItemId}`);
  }

  getExpired(date?: string): Observable<Inventory[]> {
    const url = date ? `${this.apiUrl}/expired?date=${date}` : `${this.apiUrl}/expired`;
    return this.http.get<Inventory[]>(url);
  }
}
