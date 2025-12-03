import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Distribution, DistributionDetail } from '../models/distribution';

@Injectable({
  providedIn: 'root'
})
export class DistributionService {
  private apiUrl = 'http://localhost:8080/api/distributions';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Distribution[]> {
    return this.http.get<Distribution[]>(this.apiUrl);
  }

  getAllPaginated(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&size=${size}`);
  }

  getById(id: number): Observable<Distribution> {
    return this.http.get<Distribution>(`${this.apiUrl}/${id}`);
  }

  create(distribution: Distribution): Observable<Distribution> {
    return this.http.post<Distribution>(this.apiUrl, distribution);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getDetails(id: number): Observable<DistributionDetail[]> {
    return this.http.get<DistributionDetail[]>(`${this.apiUrl}/${id}/details`);
  }

  updateStatus(id: number, status: string): Observable<Distribution> {
    return this.http.patch<Distribution>(`${this.apiUrl}/${id}/status?status=${status}`, {});
  }
}
